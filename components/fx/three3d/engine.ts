import * as THREE from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'

import {buildScene, type BuiltScene, type SceneKind} from './scenes'

/**
 * Motor 3D das versões espelhadas da Rilla: joias dos superpoderes e objetos
 * do "Como funciona".
 *
 * Um único WebGLRenderer, fora da tela, para a página inteira (o vidro canelado
 * já usa outros contextos). Cada cartão tem o próprio <canvas> 2D dentro dele:
 * o renderer desenha a cena do cartão num canto do buffer e o quadro é copiado
 * com drawImage. Assim a joia gira, vira e sai da moldura junto com o cartão,
 * sem um canvas por cima de tudo.
 *
 * Custo: uma passada por cena (sem transmission), ~30 quadros por segundo nos
 * cartões visíveis e o ritmo cheio só no que está sob o cursor; nada para
 * cartão virado ou fora da tela. O laço para sozinho quando não há o que
 * desenhar, e o renderer é descartado quando o último cartão sai.
 */

export type StageHandle = {
  setVisible(visible: boolean): void
  setPaused(paused: boolean): void
  setHovered(hovered: boolean): void
  /** posição do cursor no cartão, de -1 a 1 */
  setPointer(x: number, y: number): void
  resize(): void
  dispose(): void
}

type Stage = {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  built: BuiltScene
  visible: boolean
  paused: boolean
  hovered: boolean
  hover: number
  pointer: {x: number; y: number}
  pointerEased: {x: number; y: number}
  last: number
  time: number
  ready: boolean
  onReady: () => void
  onFail: () => void
}

const MAX_DPR = 2

let renderer: THREE.WebGLRenderer | null = null
let envTexture: THREE.Texture | null = null
let lost = false
let frame = 0
const stages = new Set<Stage>()

function getRenderer() {
  if (renderer || lost) return renderer
  try {
    renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'})
  } catch {
    lost = true
    return null
  }
  renderer.setPixelRatio(1)
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.autoClear = false
  const pmrem = new THREE.PMREMGenerator(renderer)
  envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  pmrem.dispose()
  renderer.domElement.addEventListener('webglcontextlost', onContextLost)
  return renderer
}

/** Perda de contexto de verdade (GPU, aba em segundo plano demais): cada cartão volta para a imagem */
function onContextLost(e: Event) {
  e.preventDefault()
  lost = true
  cancelAnimationFrame(frame)
  frame = 0
  for (const stage of stages) stage.onFail()
}

function disposeRenderer() {
  cancelAnimationFrame(frame)
  frame = 0
  envTexture?.dispose()
  envTexture = null
  if (renderer) {
    // O forceContextLoss dispara 'webglcontextlost': sem tirar o ouvinte antes, o descarte
    // normal (troca de página) marcaria o motor como sem WebGL e a volta para a home ficaria sem 3D.
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
    renderer.dispose()
    renderer.forceContextLoss()
  }
  renderer = null
}

/** O buffer cresce até o maior cartão (nunca diminui enquanto há cartões). */
function ensureSize(r: THREE.WebGLRenderer, w: number, h: number) {
  const size = r.getSize(new THREE.Vector2())
  if (size.x >= w && size.y >= h) return
  r.setSize(Math.max(size.x, w), Math.max(size.y, h), false)
}

function sizeCanvas(stage: Stage) {
  const rect = stage.canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
  const w = Math.max(1, Math.round(rect.width * dpr))
  const h = Math.max(1, Math.round(rect.height * dpr))
  if (stage.canvas.width !== w || stage.canvas.height !== h) {
    stage.canvas.width = w
    stage.canvas.height = h
  }
  stage.built.camera.aspect = w / h
  stage.built.camera.updateProjectionMatrix()
}

function viewportOf(stage: Stage) {
  return {width: stage.canvas.width, height: stage.canvas.height, dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR)}
}

function draw(r: THREE.WebGLRenderer, stage: Stage) {
  const {width: w, height: h} = stage.canvas
  ensureSize(r, w, h)
  const bufferH = r.domElement.height
  r.setViewport(0, 0, w, h)
  r.setScissor(0, 0, w, h)
  r.setScissorTest(true)
  r.clear()
  r.render(stage.built.scene, stage.built.camera)
  // O viewport fica no canto de baixo do buffer (origem do WebGL); no canvas 2D, é o fim da imagem.
  stage.ctx.clearRect(0, 0, w, h)
  stage.ctx.drawImage(r.domElement, 0, bufferH - h, w, h, 0, 0, w, h)
  if (!stage.ready) {
    stage.ready = true
    stage.onReady()
  }
}

function loop(now: number) {
  frame = 0
  const r = getRenderer()
  if (!r) return
  let active = false
  for (const stage of stages) {
    if (!stage.visible || stage.paused) continue
    active = true
    // 30 quadros por segundo parado; ritmo cheio sob o cursor ou com o hover ainda assentando
    const settling = Math.abs(stage.hover - (stage.hovered ? 1 : 0)) > 0.01
    const interval = stage.hovered || settling ? 1000 / 60 : 1000 / 30
    if (stage.last && now - stage.last < interval - 2) continue
    const dt = Math.min(0.05, stage.last ? (now - stage.last) / 1000 : 1 / 60)
    stage.last = now
    stage.time += dt
    const k = 1 - Math.pow(0.0015, dt)
    stage.hover += ((stage.hovered ? 1 : 0) - stage.hover) * k
    stage.pointerEased.x += (stage.pointer.x - stage.pointerEased.x) * k
    stage.pointerEased.y += (stage.pointer.y - stage.pointerEased.y) * k
    stage.built.update(stage.time, dt, {hover: stage.hover, pointer: stage.pointerEased, envMap: envTexture, viewport: viewportOf(stage)})
    draw(r, stage)
  }
  if (active) frame = requestAnimationFrame(loop)
}

function kick() {
  if (!frame && !lost) frame = requestAnimationFrame(loop)
}

/** Liga um cartão ao motor. Devolve null quando não há WebGL (fica a imagem estática). */
export function registerStage(
  canvas: HTMLCanvasElement,
  kind: SceneKind,
  {onReady, onFail}: {onReady: () => void; onFail: () => void},
): StageHandle | null {
  const r = getRenderer()
  const ctx = canvas.getContext('2d')
  if (!r || !ctx || !envTexture) return null

  const built = buildScene(kind, envTexture)
  const stage: Stage = {
    canvas,
    ctx,
    built,
    visible: false,
    paused: false,
    hovered: false,
    hover: 0,
    pointer: {x: 0, y: 0},
    pointerEased: {x: 0, y: 0},
    last: 0,
    time: Math.random() * 10,
    ready: false,
    onReady,
    onFail,
  }
  stages.add(stage)
  sizeCanvas(stage)

  return {
    setVisible(visible) {
      stage.visible = visible
      stage.last = 0
      kick()
    },
    setPaused(paused) {
      stage.paused = paused
      stage.last = 0
      kick()
    },
    setHovered(hovered) {
      stage.hovered = hovered
      if (!hovered) stage.pointer = {x: 0, y: 0}
      kick()
    },
    setPointer(x, y) {
      stage.pointer = {x, y}
    },
    resize() {
      sizeCanvas(stage)
      stage.last = 0
      kick()
    },
    dispose() {
      stages.delete(stage)
      built.dispose()
      if (!stages.size) disposeRenderer()
    },
  }
}

/** Para a página de captura (/lab/3d): desenha um quadro já assentado, sem laço. */
export function renderStill(canvas: HTMLCanvasElement, kind: SceneKind, time = 2.2) {
  const r = getRenderer()
  const ctx = canvas.getContext('2d')
  if (!r || !ctx || !envTexture) return null
  const built = buildScene(kind, envTexture)
  const stage: Stage = {
    canvas,
    ctx,
    built,
    visible: true,
    paused: false,
    hovered: false,
    hover: 0,
    pointer: {x: 0, y: 0},
    pointerEased: {x: 0, y: 0},
    last: 0,
    time,
    ready: false,
    onReady: () => {},
    onFail: () => {},
  }
  sizeCanvas(stage)
  // Alguns passos para os materiais e a flutuação assentarem
  for (let i = 0; i < 3; i++) built.update(time, 0, {hover: 0, pointer: {x: 0, y: 0}, envMap: envTexture, viewport: viewportOf(stage)})
  draw(r, stage)
  return () => built.dispose()
}
