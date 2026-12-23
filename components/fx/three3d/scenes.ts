import * as THREE from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js'
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js'
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js'

/**
 * As cenas 3D, todas modeladas em código (sem arquivo externo):
 *
 * - Joias dos superpoderes, no lugar dos super-heróis da Rilla. Cada poder é uma
 *   pedra lapidada no formato do poder, seguindo o desenho de facetas que o
 *   usuário mandou (26/11/2026): topázio imperial em raio (Supervelocidade),
 *   citrino em olho com a íris lapidada em estrela (Supervisão) e rubi em
 *   estrela de seis pontas (Omnipresença, com um anel em volta).
 *   O ar de desenho animado vem das facetas grandes com sombreado chapado, do
 *   contorno claro das arestas, do miolo que brilha e das estrelinhas em volta.
 *   Sem transmission/dispersion: uma passada de renderização por cena.
 *
 * - Objetos do "Como funciona", no lugar dos objetos 3D da Rilla: os balões de
 *   conversa com a onda da voz, o celular gravando (o timer do app) e a
 *   prancheta com o roteiro e o lápis. Grafite com detalhes em laranja, para
 *   ficarem sobre o cartão laranja como os da Rilla ficam sobre o amarelo.
 */

export type SceneKind =
  | 'gem-velocidade'
  | 'gem-visao'
  | 'gem-teletransporte'
  | 'obj-bubbles'
  | 'obj-phone'
  | 'obj-clipboard'

export type UpdateState = {
  hover: number
  pointer: {x: number; y: number}
  envMap: THREE.Texture | null
  /** tamanho do quadro em pixels de dispositivo e a densidade (para o traço com espessura fixa) */
  viewport?: {width: number; height: number; dpr: number}
}

export type BuiltScene = {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  update(time: number, dt: number, state: UpdateState): void
  dispose(): void
}

const ORANGE = new THREE.Color('#ff8025')
const GRAPHITE = new THREE.Color('#1c1c1c')

/** Junta o que precisa ser descartado (geometrias, materiais, texturas) */
class Bin {
  private items: {dispose(): void}[] = []
  add<T extends {dispose(): void}>(item: T): T {
    this.items.push(item)
    return item
  }
  dispose() {
    for (const item of this.items) item.dispose()
    this.items = []
  }
}

function lights(scene: THREE.Scene, rim: THREE.ColorRepresentation) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.35))
  const key = new THREE.DirectionalLight(0xffffff, 2.4)
  key.position.set(2.5, 4, 5)
  scene.add(key)
  const fill = new THREE.DirectionalLight(0xffffff, 0.6)
  fill.position.set(-4, -1, 3)
  scene.add(fill)
  const back = new THREE.DirectionalLight(rim, 2.2)
  back.position.set(-2, 2, -4)
  scene.add(back)
}

function camera() {
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
  cam.position.set(0, 0, 8.5)
  return cam
}

/* ------------------------------------------------------------------ */
/* Joias                                                              */
/* ------------------------------------------------------------------ */

type P3 = [number, number, number]
type Face = {v: number[]; m?: number}

/** Pontos de um desenho de facetas, sem repetir: o mesmo nó em duas facetas vira o mesmo índice. */
class Sketch {
  pts: P3[] = []
  private keys = new Map<string, number>()
  pt(x: number, y: number, h = 0) {
    const key = `${Math.round(x * 1e4)},${Math.round(y * 1e4)}`
    let i = this.keys.get(key)
    if (i === undefined) {
      i = this.pts.push([x, y, h]) - 1
      this.keys.set(key, i)
    }
    return i
  }
}

/**
 * Pedra lapidada a partir de um desenho de facetas. Cada ponto é (x, y, h): no
 * contorno h = 0, e quanto maior o h, mais o ponto sobe na frente. Cada faceta
 * é um polígono do desenho (triangulado em leque a partir do primeiro ponto).
 * O verso espelha a frente, um pouco mais fundo (o pavilhão), e uma cintura
 * fina fecha o contorno. Faces com `m: 1` vão para o segundo material.
 *
 * Devolve também as linhas do traço: os lados de cada faceta, exatamente as
 * linhas do desenho (o leque interno não ganha traço), na frente e no verso.
 */
function facetedSolid(pts: P3[], faces: Face[], outline: number[], {girdle = 0.05, back = 1.25} = {}) {
  const groups: number[][] = [[], []]
  // Normal média de cada faceta, repetida nos vértices dela: a faceta inteira ganha um
  // tom só, mesmo quando o leque dela não é plano (as facetas curvas do olho)
  const normals: number[][] = [[], []]
  const v = (i: number, side: number) => {
    const [x, y, h] = pts[i]
    return new THREE.Vector3(x, y, side * (girdle + h * (side > 0 ? 1 : back)))
  }
  const ab = new THREE.Vector3()
  const ac = new THREE.Vector3()
  // Triângulo com a face virada para `out` (troca a ordem se precisar)
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, out: THREE.Vector3, m: number, fn?: THREE.Vector3) => {
    const n = ab.subVectors(b, a).cross(ac.subVectors(c, a)).clone()
    if (n.lengthSq() < 1e-10) return
    const flip = n.dot(out) < 0
    if (flip) n.negate()
    const [p, q] = flip ? [c, b] : [b, c]
    groups[m].push(a.x, a.y, a.z, p.x, p.y, p.z, q.x, q.y, q.z)
    const f = (fn ?? n).clone().normalize()
    normals[m].push(f.x, f.y, f.z, f.x, f.y, f.z, f.x, f.y, f.z)
  }
  // Soma das normais (ponderadas pela área) dos triângulos do leque, virada para `out`
  const facetNormal = (idx: number[], side: number, out: THREE.Vector3) => {
    const sum = new THREE.Vector3()
    for (let k = 1; k < idx.length - 1; k++) {
      const a = v(idx[0], side)
      const n = ab.subVectors(v(idx[k], side), a).cross(ac.subVectors(v(idx[k + 1], side), a))
      sum.add(n.dot(out) < 0 ? n.negate() : n)
    }
    return sum.normalize()
  }
  const up = new THREE.Vector3(0, 0, 1)
  const down = new THREE.Vector3(0, 0, -1)
  const lineKeys = new Set<string>()
  const lines: number[] = []
  const line = (i: number, j: number) => {
    const key = i < j ? `${i}-${j}` : `${j}-${i}`
    if (lineKeys.has(key)) return
    lineKeys.add(key)
    for (const side of [1, -1]) {
      const a = v(i, side)
      const b = v(j, side)
      lines.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
  for (const {v: idx, m = 0} of faces) {
    const nf = facetNormal(idx, 1, up)
    const nb = facetNormal(idx, -1, down)
    for (let k = 1; k < idx.length - 1; k++) {
      tri(v(idx[0], 1), v(idx[k], 1), v(idx[k + 1], 1), up, m, nf)
      tri(v(idx[0], -1), v(idx[k], -1), v(idx[k + 1], -1), down, m, nb)
    }
    idx.forEach((i, k) => line(i, idx[(k + 1) % idx.length]))
  }
  // Cintura: uma faixa de quadriláteros em volta, virada para fora
  const center = new THREE.Vector3()
  for (const i of outline) center.add(new THREE.Vector3(pts[i][0], pts[i][1], 0))
  center.divideScalar(outline.length)
  outline.forEach((i, k) => {
    const j = outline[(k + 1) % outline.length]
    const a1 = v(i, 1), b1 = v(j, 1), a0 = v(i, -1), b0 = v(j, -1)
    const out = new THREE.Vector3((pts[i][0] + pts[j][0]) / 2, (pts[i][1] + pts[j][1]) / 2, 0).sub(center)
    tri(a1, b1, b0, out, 0)
    tri(a1, b0, a0, out, 0)
  })
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([...groups[0], ...groups[1]], 3))
  geo.setAttribute('facetNormal', new THREE.Float32BufferAttribute([...normals[0], ...normals[1]], 3))
  geo.addGroup(0, groups[0].length / 3, 0)
  if (groups[1].length) geo.addGroup(groups[0].length / 3, groups[1].length / 3, 1)
  geo.computeVertexNormals()
  return {geo, lines}
}

type Faceted = ReturnType<typeof facetedSolid>

/**
 * Raio (Supervelocidade), ponto a ponto do desenho de referência: duas lâminas
 * e o degrau do meio, com o cume correndo da ponta de cima até a de baixo.
 */
function bolt(): Faceted {
  // Pixels do desenho (y para baixo), centrados e normalizados
  const px = (x: number, y: number, h = 0): P3 => [(x - 362) / 235, -(y - 407) / 235, h]
  const pts: P3[] = [
    px(468, 165), // 0 ponta de cima
    px(405, 348), // 1 dente de cima
    px(556, 352), // 2 ponta da direita
    px(238, 650), // 3 ponta de baixo
    px(312, 450), // 4 dente de baixo
    px(168, 440), // 5 ponta da esquerda
    px(292, 393, 0.34), // 6 cume, à esquerda do degrau
    px(428, 398, 0.34), // 7 cume, à direita do degrau
  ]
  // As seis facetas do desenho: lâmina de cima (2), degrau (2), lâmina de baixo (2)
  const faces: Face[] = [[0, 6, 5], [0, 1, 6], [1, 2, 7, 6], [5, 6, 7, 4], [2, 3, 7], [7, 3, 4]].map((f) => ({v: f}))
  return facetedSolid(pts, faces, [0, 1, 2, 3, 4, 5])
}

/**
 * Olho (Supervisão), seguindo o desenho (meia-largura = 1): contorno de
 * amêndoa; quatro nós na íris (K), topo e base (T, B) e quatro nós no contorno
 * (C); a estrela de seis pontas (T, B e os K) lapidada em volta da pupila, que
 * é a mesa redonda no meio, num âmbar mais fundo. O arco da íris só aparece nas
 * laterais, entre os K.
 */
function eye(): Faceted {
  const s = new Sketch()
  const cy = -0.572
  const R = 1.152
  const IRIS = 0.515
  const PUPIL = 0.317
  const HI = 0.2 // íris
  const HP = 0.34 // mesa
  // Contorno: arco de cima (sy = 1) ou de baixo, de x0 a x1
  const rimAt = (x: number, sy: number) => s.pt(x, Math.abs(x) >= 1 ? 0 : sy * (cy + Math.sqrt(R * R - x * x)))
  const rim = (x0: number, x1: number, sy: number, n: number) =>
    Array.from({length: n + 1}, (_, i) => rimAt(x0 + ((x1 - x0) * i) / n, sy))
  const arc = (r: number, a0: number, a1: number, n: number, h: number) =>
    Array.from({length: n + 1}, (_, i) => {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
      return s.pt(Math.cos(a) * r, Math.sin(a) * r, h)
    })
  const KA = (Math.atan2(0.246, 0.452) * 180) / Math.PI // ângulo dos K
  const CX = 0.294
  const tipR = s.pt(1, 0)
  const tipL = s.pt(-1, 0)
  const faces: Face[] = []
  // Pontas: leque do canto até o arco da íris
  faces.push({v: [tipR, ...arc(IRIS, KA, -KA, 4, HI)]}, {v: [tipL, ...arc(IRIS, 180 + KA, 180 - KA, 4, HI)]})
  // Íris nas laterais: leque do vale da pupila (0° e 180°) até o arco
  faces.push({v: [s.pt(PUPIL, 0, HP), ...arc(IRIS, -KA, KA, 4, HI)]})
  faces.push({v: [s.pt(-PUPIL, 0, HP), ...arc(IRIS, 180 - KA, 180 + KA, 4, HI)]})
  for (const sy of [1, -1]) {
    const T = s.pt(0, sy * 0.424, HI)
    // Faixa de cima (ou de baixo) do contorno, entre os dois C
    faces.push({v: [T, ...rim(CX, -CX, sy, 4)]})
    // Ponta T da estrela: leque até o arco da pupila entre os vales de 55° e 125°
    faces.push({v: [T, ...arc(PUPIL, sy * 55, sy * 125, 6, HP)]})
    for (const sx of [1, -1]) {
      const K = s.pt(sx * 0.452, sy * 0.246, HI)
      const C = rimAt(sx * CX, sy)
      const side = sx > 0 ? 0 : 180 // vale da pupila na lateral
      const v55 = sx > 0 ? sy * 55 : sy * 125 // vale entre K e T
      faces.push({v: [K, ...rim(sx * CX, sx, sy, 6)]}) // canto de fora, até a ponta
      faces.push({v: [K, T, C]}) // triângulo C–T–K
      faces.push({v: [K, T, s.pt(Math.cos((v55 * Math.PI) / 180) * PUPIL, Math.sin((v55 * Math.PI) / 180) * PUPIL, HP)]})
      // Ponta K da estrela: leque até o arco da pupila entre o vale lateral e o de 55°
      const a0 = sy > 0 ? side : side === 0 ? 360 : 180
      faces.push({v: [K, ...arc(PUPIL, a0, sy > 0 ? v55 : v55 < 0 ? 360 + v55 : v55, 5, HP)]})
    }
  }
  // Mesa (pupila): todos os pontos já criados no círculo da pupila, em ordem de ângulo
  const table = s.pts
    .map(([x, y, h], i) => ({i, a: Math.atan2(y, x), on: h === HP && Math.abs(Math.hypot(x, y) - PUPIL) < 1e-3}))
    .filter((p) => p.on)
    .sort((p, q) => p.a - q.a)
    .map((p) => p.i)
  faces.push({v: table, m: 1})
  // Contorno com os mesmos pontos das facetas (sem fresta entre a frente e a cintura)
  const half = (sy: number) => [...rim(1, CX, sy, 6), ...rim(CX, -CX, sy, 4), ...rim(-CX, -1, sy, 6)]
  const outline = [...half(1), ...half(-1).reverse()].filter((i, k, all) => all.indexOf(i) === k)
  return facetedSolid(s.pts, faces, outline, {back: 1.4})
}

/**
 * Estrela de seis pontas (Omnipresença), com os pontos medidos no desenho:
 * as pontas de lado e os dentes de cima ficam na mesma altura, então as arestas
 * de cima são retas. Cumes do centro até cada ponta, vales até os dentes.
 */
function star6(): Faceted {
  const ring: [number, number][] = [
    [0, 1], [-0.25, 0.445], [-0.85, 0.445], [-0.5, 0], [-0.85, -0.445], [-0.25, -0.445],
    [0, -1], [0.25, -0.445], [0.85, -0.445], [0.5, 0], [0.85, 0.445], [0.25, 0.445],
  ]
  const pts: P3[] = [[0, 0, 0.42], ...ring.map(([x, y]): P3 => [x, y, 0])]
  const faces: Face[] = Array.from({length: 12}, (_, k) => ({v: [0, 1 + k, 1 + ((k + 1) % 12)]}))
  return facetedSolid(pts, faces, Array.from({length: 12}, (_, k) => 1 + k))
}

/** Estrela de quatro pontas, o brilho de desenho animado em volta da joia. */
function starTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const m = size / 2
  const grad = g.createRadialGradient(m, m, 0, m, m, m)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.6)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.beginPath()
  g.moveTo(m, 0)
  g.quadraticCurveTo(m + 6, m - 6, size, m)
  g.quadraticCurveTo(m + 6, m + 6, m, size)
  g.quadraticCurveTo(m - 6, m + 6, 0, m)
  g.quadraticCurveTo(m - 6, m - 6, m, 0)
  g.fill()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Joia cartoon: cada faceta ganha um tom próprio (hash da normal), somado à luz e
 * quantizado em quatro faixas, do fundo escuro da pedra à luz. Por cima, o aro de
 * fresnel e um brilho pontual duro, como nas ilustrações de pedras preciosas.
 * Normal de cada faceta do desenho (atributo facetNormal), em espaço de câmera:
 * a luz fica fixa em relação ao olho e as facetas acendem conforme a pedra gira.
 */
function gemMaterial([deep, mid, light]: [string, string, string]) {
  return new THREE.ShaderMaterial({
    // Empurra a pedra um tico para trás: o traço das facetas fica por cima sem brigar no z
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    uniforms: {
      uDeep: {value: new THREE.Color(deep)},
      uMid: {value: new THREE.Color(mid)},
      uLight: {value: new THREE.Color(light)},
      uTime: {value: 0},
      uGlow: {value: 0},
    },
    vertexShader: /* glsl */ `
      attribute vec3 facetNormal;
      varying vec3 vView;
      varying vec3 vFacet;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = mv.xyz;
        vFacet = normalize(normalMatrix * facetNormal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uDeep;
      uniform vec3 uMid;
      uniform vec3 uLight;
      uniform float uTime;
      uniform float uGlow;
      varying vec3 vView;
      varying vec3 vFacet;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        // Normal da faceta do desenho (igual em todos os triângulos dela)
        vec3 n = normalize(vFacet);
        vec3 v = normalize(-vView);
        vec3 l = normalize(vec3(0.45, 0.8, 0.55));
        // Tom da faceta: luz difusa + um desvio fixo por faceta (o "brilho interno" lapidado)
        float facet = hash(floor(n * 6.0 + 0.5));
        float diffuse = dot(n, l) * 0.5 + 0.5;
        float t = clamp(0.02 + diffuse * 0.62 + (facet - 0.5) * 0.7 + uGlow * 0.12, 0.0, 1.0);
        t = floor(t * 4.0) / 3.0;
        vec3 col = t < 0.5 ? mix(uDeep, uMid, t * 2.0) : mix(uMid, uLight, (t - 0.5) * 2.0);
        // Aro de luz na silhueta
        float fres = pow(1.0 - max(dot(n, v), 0.0), 2.5);
        col += uLight * fres * 0.28;
        // Brilho pontual duro (reflexo da luz principal), que pisca com o giro
        vec3 r = reflect(-l, n);
        float spec = pow(max(dot(r, v), 0.0), 20.0);
        col = mix(col, vec3(1.0), step(0.55, spec) * 0.9);
        // Cintilância lenta numa faceta ou outra
        col += uLight * step(0.94, facet) * (0.5 + 0.5 * sin(uTime * 3.0 + facet * 40.0)) * 0.35;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
}

type GemSpec = {
  color: string
  /** fundo da faceta, tom do meio e luz (cores sRGB) */
  palette: [string, string, string]
  geometry: () => Faceted
  /** inclinação base, para mostrar a mesa e o pavilhão */
  baseRotation: [number, number, number]
  scale: number
  portal?: boolean
  /** rastros de velocidade atrás da pedra (Supervelocidade) */
  streaks?: boolean
  /** direção (rad) para onde os rastros ficam, atrás da pedra */
  streakAngle?: number
  /** fundo, meio e luz da pupila (as faces do segundo material) */
  pupil?: [string, string, string]
  /** eixo local do giro (a estrela gira de frente, como um cata-vento) */
  spinAxis?: [number, number, number]
  /** em vez de girar inteira, balança de frente (amplitude em x e em y): as pedras chatas não somem de perfil */
  rock?: [number, number]
}

const GEMS: Record<'gem-velocidade' | 'gem-visao' | 'gem-teletransporte', GemSpec> = {
  // Topázio imperial, laranja da marca: o raio, com os rastros saindo de trás da ponta de cima
  'gem-velocidade': {color: '#ff7a1a', palette: ['#6a1500', '#ff5a00', '#ffc070'], geometry: bolt, baseRotation: [0.18, 0, 0], scale: 1.45, rock: [0.3, 0.3], streaks: true, streakAngle: Math.atan2(485, 230)},
  // Citrino, âmbar: o olho de frente, com a pupila num âmbar mais fundo
  'gem-visao': {color: '#ffb21f', palette: ['#6e2f00', '#ff9d00', '#ffe27a'], pupil: ['#1c0800', '#4a1c00', '#b8601c'], geometry: eye, baseRotation: [0.16, 0, 0], scale: 1.42, rock: [0.3, 0.32]},
  // Rubi, vermelho da marca: a estrela de seis pontas girando de frente, com o anel de portal
  'gem-teletransporte': {color: '#e8302a', palette: ['#3a0008', '#d40a28', '#ff7d8c'], geometry: star6, baseRotation: [0.32, 0, 0], scale: 1.3, portal: true, spinAxis: [0, 0, 1]},
}

function buildGem(kind: keyof typeof GEMS, env: THREE.Texture): BuiltScene {
  const spec = GEMS[kind]
  const bin = new Bin()
  const scene = new THREE.Scene()
  scene.environment = env
  const color = new THREE.Color(spec.color)
  lights(scene, color)
  const cam = camera()
  // Canvas maior que o cartão (SuperpowerCards): a câmera recua para a joia manter o tamanho
  cam.position.z = 10.2

  const root = new THREE.Group()
  scene.add(root)
  const gem = new THREE.Group()
  root.add(gem)

  const {geo, lines} = spec.geometry()
  bin.add(geo)

  // Pedra opaca com o shader de joia cartoon (gemMaterial): facetas em faixas, aro e brilho
  const palette = spec.palette
  const gemMat = bin.add(gemMaterial(palette))
  const mats = [gemMat]
  if (spec.pupil) mats.push(bin.add(gemMaterial(spec.pupil)))
  const body = new THREE.Mesh(geo, mats)
  gem.add(body)

  // Traço de ilustração: as linhas do desenho, com espessura fixa na tela (1,5 px)
  const lineGeo = bin.add(new LineSegmentsGeometry().setPositions(lines))
  const lineMat = bin.add(
    new LineMaterial({color: new THREE.Color(palette[2]).lerp(new THREE.Color('#ffffff'), 0.55), linewidth: 1.5, transparent: true, opacity: 0.85}),
  )
  gem.add(new LineSegments2(lineGeo, lineMat))

  // Anel em volta da estrela (Omnipresença)
  let portal: THREE.Mesh | null = null
  if (spec.portal) {
    portal = new THREE.Mesh(
      bin.add(new THREE.TorusGeometry(1.3, 0.04, 10, 120)),
      bin.add(new THREE.MeshBasicMaterial({color: '#ff5a3c', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false})),
    )
    // O arco da frente cruza a estrela no meio, sem lavar a linha das pontas de cima
    portal.rotation.x = Math.PI / 2.15
    root.add(portal)
  }

  // Rastros de velocidade: faixas finas que saem de trás da pedra, na diagonal dela
  const streaks: {mesh: THREE.Mesh; phase: number}[] = []
  if (spec.streaks) {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 8
    const g = c.getContext('2d')!
    const grad = g.createLinearGradient(0, 0, 256, 0)
    grad.addColorStop(0, 'rgba(255,190,120,0)')
    grad.addColorStop(0.85, 'rgba(255,190,120,1)')
    grad.addColorStop(1, 'rgba(255,190,120,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 256, 8)
    const tex = bin.add(new THREE.CanvasTexture(c))
    const streakGeo = bin.add(new THREE.PlaneGeometry(0.8, 0.035))
    const group = new THREE.Group()
    group.rotation.z = (spec.streakAngle ?? spec.baseRotation[2]) + Math.PI
    root.add(group)
    // Desvio lateral de cada faixa em relação ao eixo do raio (o x vem do update)
    ;[0.2, -0.02, -0.24].forEach((y, i) => {
      const mat = bin.add(new THREE.MeshBasicMaterial({map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false}))
      const mesh = new THREE.Mesh(streakGeo, mat)
      mesh.position.set(0, y, -0.6)
      group.add(mesh)
      streaks.push({mesh, phase: i * 1.7})
    })
  }

  // Estrelinhas em volta, piscando
  const starTex = bin.add(starTexture())
  const stars: {sprite: THREE.Sprite; phase: number; size: number}[] = []
  const spots: [number, number, number, number][] = [
    [1.35, 1.05, 0.4, 0.42],
    [-1.3, 0.55, 0.3, 0.3],
    [0.95, -1.2, 0.2, 0.26],
    [-0.75, -1.35, -0.2, 0.2],
    [0.2, 1.6, 0.1, 0.22],
  ]
  for (const [x, y, z, size] of spots) {
    const mat = bin.add(new THREE.SpriteMaterial({map: starTex, color: '#fff4dc', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false}))
    const sprite = new THREE.Sprite(mat)
    sprite.position.set(x, y, z)
    root.add(sprite)
    stars.push({sprite, phase: Math.random() * Math.PI * 2, size})
  }

  gem.rotation.set(...spec.baseRotation)
  const spin = new THREE.Vector3(...(spec.spinAxis ?? [0, 1, 0]))

  return {
    scene,
    camera: cam,
    update(time, dt, {hover, pointer, viewport}) {
      if (viewport) {
        lineMat.resolution.set(viewport.width, viewport.height)
        lineMat.linewidth = 1.5 * viewport.dpr
      }
      // Gira devagar no próprio eixo; no hover, mais rápido
      if (spec.rock) {
        const [bx, by, bz] = spec.baseRotation
        const [ax, ay] = spec.rock
        gem.rotation.set(bx + Math.sin(time * 1.1) * ax * (1 + hover * 0.5), by + Math.sin(time * 0.8) * ay * (1 + hover * 0.5), bz)
      } else {
        gem.rotateOnAxis(spin, dt * (0.55 + hover * 1.1))
      }
      // Inclina para o cursor e flutua
      root.rotation.x = pointer.y * 0.35
      root.rotation.y = pointer.x * 0.45
      root.position.y = Math.sin(time * 1.3) * 0.08 + hover * 0.22
      const s = spec.scale * (1 + hover * 0.16)
      root.scale.setScalar(s)
      for (const mat of mats) {
        mat.uniforms.uTime.value = time
        mat.uniforms.uGlow.value = hover
      }
      if (portal) portal.rotation.z = time * 0.9
      for (const streak of streaks) {
        const k = (time * 1.6 + streak.phase) % 2
        streak.mesh.position.x = -0.6 - k * 0.25 - (streak.phase % 1) * 0.1
        ;(streak.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin((k / 2) * Math.PI) * (0.55 + hover * 0.45)
      }
      for (const star of stars) {
        const twinkle = Math.max(0, Math.sin(time * 2.4 + star.phase))
        star.sprite.scale.setScalar(star.size * (0.35 + twinkle * (0.9 + hover * 0.6)))
        ;(star.sprite.material as THREE.SpriteMaterial).opacity = 0.25 + twinkle * 0.75
      }
    },
    dispose: () => bin.dispose(),
  }
}

/* ------------------------------------------------------------------ */
/* Objetos do "Como funciona"                                         */
/* ------------------------------------------------------------------ */

function bodyMaterial(bin: Bin) {
  return bin.add(
    new THREE.MeshPhysicalMaterial({
      color: GRAPHITE,
      roughness: 0.32,
      metalness: 0.15,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.2,
    }),
  )
}

/** Fonte do display (Anton) já carregada pela página, para escrever no canvas */
function displayFont() {
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-anton').trim()
  return family || 'Impact, sans-serif'
}
function sansFont() {
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-inter').trim()
  return family || 'system-ui, sans-serif'
}

/** Onda de fala como curva 3D: picos no meio, calma nas pontas (a onda da marca) */
function waveCurve(width: number, height: number, seed: number) {
  const points: THREE.Vector3[] = []
  const n = 120
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = (t - 0.5) * width
    const envelope = Math.pow(Math.sin(t * Math.PI), 2.2)
    const y = Math.sin(t * 38 + seed) * Math.sin(t * 7 + seed * 2) * envelope * height
    points.push(new THREE.Vector3(x, y, 0))
  }
  return new THREE.CatmullRomCurve3(points)
}

function buildBubbles(env: THREE.Texture): BuiltScene {
  const bin = new Bin()
  const scene = new THREE.Scene()
  scene.environment = env
  lights(scene, ORANGE)
  const cam = camera()
  const root = new THREE.Group()
  scene.add(root)

  const body = bodyMaterial(bin)
  const lineMat = bin.add(new THREE.MeshStandardMaterial({color: '#ffb08a', emissive: '#ff8025', emissiveIntensity: 0.9, roughness: 0.3, metalness: 0.4}))

  const bubble = (seed: number) => {
    const g = new THREE.Group()
    const box = new THREE.Mesh(bin.add(new RoundedBoxGeometry(1.9, 1.25, 0.42, 5, 0.3)), body)
    g.add(box)
    // Rabicho do balão
    const tailShape = new THREE.Shape()
    tailShape.moveTo(-0.22, 0)
    tailShape.lineTo(0.22, 0)
    tailShape.lineTo(0, -0.38)
    tailShape.closePath()
    const tail = new THREE.Mesh(
      bin.add(new THREE.ExtrudeGeometry(tailShape, {depth: 0.34, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2})),
      body,
    )
    tail.position.set(-0.45, -0.6, -0.17)
    g.add(tail)
    const wave = new THREE.Mesh(bin.add(new THREE.TubeGeometry(waveCurve(1.45, 0.36, seed), 160, 0.028, 6)), lineMat)
    wave.position.z = 0.23
    g.add(wave)
    return g
  }

  const backBubble = bubble(1.7)
  backBubble.position.set(0.55, 0.5, -0.6)
  backBubble.rotation.set(0.12, -0.35, 0.04)
  backBubble.scale.setScalar(0.9)
  root.add(backBubble)
  const frontBubble = bubble(0.4)
  frontBubble.position.set(-0.4, -0.35, 0.3)
  frontBubble.rotation.set(0.1, 0.32, -0.05)
  root.add(frontBubble)

  return {
    scene,
    camera: cam,
    update(time, _dt, {hover, pointer}) {
      root.rotation.y = Math.sin(time * 0.6) * 0.18 + pointer.x * 0.35
      root.rotation.x = -0.08 + pointer.y * 0.25
      root.position.y = Math.sin(time * 1.1) * 0.06
      root.scale.setScalar(1 + hover * 0.06)
      frontBubble.position.y = -0.35 + Math.sin(time * 1.6) * 0.05
      backBubble.position.y = 0.5 + Math.sin(time * 1.6 + 1.4) * 0.05
    },
    dispose: () => bin.dispose(),
  }
}

/** Tela do celular gravando: "Gravando", o timer e a onda (redesenhada aos poucos) */
function phoneScreen(bin: Bin) {
  const w = 440
  const h = 920
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  const tex = bin.add(new THREE.CanvasTexture(c))
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const display = displayFont()
  const sans = sansFont()

  const draw = (seconds: number, phase: number) => {
    g.fillStyle = '#0d0d0d'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#ff8025'
    g.beginPath()
    g.arc(w / 2 - 70, 120, 9, 0, Math.PI * 2)
    g.fill()
    g.font = `600 30px ${sans}`
    g.textAlign = 'left'
    g.fillText('Gravando', w / 2 - 50, 131)
    g.fillStyle = '#ffffff'
    g.textAlign = 'center'
    g.font = `150px ${display}`
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
    const ss = String(seconds % 60).padStart(2, '0')
    g.fillText(`${mm}:${ss}`, w / 2, 470)
    // Onda em barras, como no app
    const bars = 34
    for (let i = 0; i < bars; i++) {
      const t = i / (bars - 1)
      const env = Math.sin(t * Math.PI) ** 0.7
      const lvl = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + phase) * Math.sin(i * 0.6 + phase * 0.7))
      const bh = 8 + lvl * env * 110
      g.fillStyle = '#ff8025'
      const x = 36 + i * ((w - 72) / (bars - 1))
      g.beginPath()
      g.roundRect(x - 3, 590 - bh / 2, 6, bh, 3)
      g.fill()
    }
    // Botão de parar
    g.strokeStyle = '#ff8025'
    g.lineWidth = 4
    g.beginPath()
    g.roundRect(w / 2 - 70, 780, 140, 64, 32)
    g.stroke()
    g.fillStyle = '#ff8025'
    g.fillRect(w / 2 - 12, 800, 24, 24)
    tex.needsUpdate = true
  }
  return {tex, draw}
}

function buildPhone(env: THREE.Texture): BuiltScene {
  const bin = new Bin()
  const scene = new THREE.Scene()
  scene.environment = env
  lights(scene, ORANGE)
  const cam = camera()
  const root = new THREE.Group()
  scene.add(root)

  const body = new THREE.Mesh(
    bin.add(new RoundedBoxGeometry(1.2, 2.44, 0.16, 6, 0.16)),
    bin.add(new THREE.MeshPhysicalMaterial({color: '#141414', roughness: 0.25, metalness: 0.6, clearcoat: 1, envMapIntensity: 1.4})),
  )
  root.add(body)
  const screen = phoneScreen(bin)
  screen.draw(63, 0)
  const glass = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(1.06, 2.22)),
    bin.add(new THREE.MeshBasicMaterial({map: screen.tex, toneMapped: false})),
  )
  glass.position.z = 0.085
  root.add(glass)
  // Reflexo do vidro por cima da tela
  const shine = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(1.06, 2.22)),
    bin.add(new THREE.MeshPhysicalMaterial({color: '#ffffff', transparent: true, opacity: 0.08, roughness: 0, metalness: 0, clearcoat: 1, envMapIntensity: 2})),
  )
  shine.position.z = 0.09
  root.add(shine)
  root.rotation.set(-0.12, 0.38, 0.06)

  let lastSecond = -1
  let lastWave = 0
  return {
    scene,
    camera: cam,
    update(time, _dt, {hover, pointer}) {
      root.rotation.y = 0.38 + Math.sin(time * 0.5) * 0.12 + pointer.x * 0.35
      root.rotation.x = -0.12 + pointer.y * 0.25
      root.position.y = Math.sin(time * 1.1) * 0.06
      root.scale.setScalar(1 + hover * 0.06)
      // O timer corre de verdade a partir de 01:03; a onda redesenha a ~12 quadros por segundo
      const seconds = 63 + Math.floor(time)
      if (seconds !== lastSecond || time - lastWave > 0.08) {
        screen.draw(seconds, time * 3)
        lastSecond = seconds
        lastWave = time
      }
    },
    dispose: () => bin.dispose(),
  }
}

/** Folha da prancheta: o roteiro com os itens se marcando um a um */
function checklistPaper(bin: Bin) {
  const w = 560
  const h = 720
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  const tex = bin.add(new THREE.CanvasTexture(c))
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const sans = sansFont()
  const items = ['Abertura', 'Descoberta', 'Apresentação', 'Objeções', 'Fechamento']
  const draw = (checked: number) => {
    g.fillStyle = '#f6f4f1'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#1f1f1f'
    g.font = `700 40px ${sans}`
    g.textAlign = 'left'
    g.fillText('Roteiro', 56, 140)
    items.forEach((item, i) => {
      const y = 230 + i * 92
      const done = i < checked
      g.lineWidth = 5
      g.strokeStyle = done ? '#ff8025' : '#c9c5bf'
      g.beginPath()
      g.roundRect(56, y - 30, 40, 40, 10)
      g.stroke()
      if (done) {
        g.strokeStyle = '#e8432a'
        g.lineWidth = 7
        g.lineCap = 'round'
        g.beginPath()
        g.moveTo(64, y - 10)
        g.lineTo(74, y)
        g.lineTo(90, y - 22)
        g.stroke()
      }
      g.fillStyle = done ? '#1f1f1f' : '#8c8781'
      g.font = `500 32px ${sans}`
      g.fillText(item, 120, y)
    })
    tex.needsUpdate = true
  }
  return {tex, draw, count: items.length}
}

function buildClipboard(env: THREE.Texture): BuiltScene {
  const bin = new Bin()
  const scene = new THREE.Scene()
  scene.environment = env
  lights(scene, ORANGE)
  const cam = camera()
  const root = new THREE.Group()
  scene.add(root)

  const board = new THREE.Mesh(bin.add(new RoundedBoxGeometry(1.8, 2.36, 0.1, 4, 0.08)), bodyMaterial(bin))
  root.add(board)
  const paper = checklistPaper(bin)
  paper.draw(3)
  const sheet = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(1.58, 2.03)),
    bin.add(new THREE.MeshStandardMaterial({map: paper.tex, roughness: 0.9})),
  )
  sheet.position.set(0, -0.08, 0.056)
  root.add(sheet)
  const metal = bin.add(new THREE.MeshStandardMaterial({color: '#d9d4cc', roughness: 0.25, metalness: 1, envMapIntensity: 1.6}))
  const clip = new THREE.Mesh(bin.add(new RoundedBoxGeometry(0.72, 0.3, 0.16, 3, 0.06)), metal)
  clip.position.set(0, 1.13, 0.08)
  root.add(clip)

  // Lápis laranja, atravessado na prancheta
  const pencil = new THREE.Group()
  const shaft = new THREE.Mesh(
    bin.add(new THREE.CylinderGeometry(0.075, 0.075, 1.7, 6)),
    bin.add(new THREE.MeshPhysicalMaterial({color: '#ff7a1a', roughness: 0.35, clearcoat: 0.6, flatShading: true})),
  )
  pencil.add(shaft)
  const wood = new THREE.Mesh(bin.add(new THREE.ConeGeometry(0.075, 0.24, 6)), bin.add(new THREE.MeshStandardMaterial({color: '#e8c9a0', roughness: 0.8, flatShading: true})))
  wood.position.y = -0.97
  wood.rotation.x = Math.PI
  pencil.add(wood)
  const lead = new THREE.Mesh(bin.add(new THREE.ConeGeometry(0.026, 0.08, 6)), bin.add(new THREE.MeshStandardMaterial({color: '#1f1f1f'})))
  lead.position.y = -1.07
  lead.rotation.x = Math.PI
  pencil.add(lead)
  const ferrule = new THREE.Mesh(bin.add(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 12)), metal)
  ferrule.position.y = 0.93
  pencil.add(ferrule)
  const eraser = new THREE.Mesh(bin.add(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 12)), bin.add(new THREE.MeshStandardMaterial({color: '#1f1f1f', roughness: 0.7})))
  eraser.position.y = 1.08
  pencil.add(eraser)
  pencil.position.set(0.55, -0.05, 0.32)
  pencil.rotation.set(0.25, 0, -0.55)
  root.add(pencil)
  root.rotation.set(-0.18, -0.3, 0.08)

  let lastChecked = 3
  return {
    scene,
    camera: cam,
    update(time, _dt, {hover, pointer}) {
      root.rotation.y = -0.3 + Math.sin(time * 0.5) * 0.12 + pointer.x * 0.35
      root.rotation.x = -0.18 + pointer.y * 0.25
      root.position.y = Math.sin(time * 1.1) * 0.06
      root.scale.setScalar(1 + hover * 0.06)
      // O lápis "escreve" e os itens se marcam um a um, em ciclo
      pencil.position.x = 0.55 + Math.sin(time * 5) * 0.03
      const checked = 1 + (Math.floor(time / 1.2) % paper.count)
      if (checked !== lastChecked) {
        paper.draw(checked)
        lastChecked = checked
      }
    },
    dispose: () => bin.dispose(),
  }
}

export function buildScene(kind: SceneKind, env: THREE.Texture): BuiltScene {
  switch (kind) {
    case 'obj-bubbles':
      return buildBubbles(env)
    case 'obj-phone':
      return buildPhone(env)
    case 'obj-clipboard':
      return buildClipboard(env)
    default:
      return buildGem(kind, env)
  }
}
