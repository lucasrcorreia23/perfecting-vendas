/**
 * Vidro canelado com uma onda sonora de luz atrás.
 *
 * As ranhuras são retas e verticais, como vidro canelado de verdade. O que
 * ondula é a luz atrás delas: em cada lateral, um foco no canto e uma linha
 * luminosa com o contorno de uma onda sonora, com um eco mais fraco abaixo.
 * Cada ranhura funciona como uma lente que amplia um trecho da cena, então a
 * linha curva vira uma sequência de picos inclinados, como um espectro de som.
 * Filetes das ranhuras só aparecem onde há luz; o centro fica escuro e liso.
 */
export const FLUTED_GLASS_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uBg;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
/** largura de uma ranhura, em pixels de CSS */
uniform float uFluteWidth;
/** intensidade da luz e da ampliação das ranhuras */
uniform float uStrength;
uniform float uGrain;
/** 0 luz só nas laterais, 1 composição maior, chegando mais perto do centro */
uniform float uSpread;
/** intensidade da luz em cada lateral: x é a esquerda, y a direita */
uniform vec2 uSides;
/** 0 a direita espelha a esquerda na diagonal (onda embaixo), 1 só na horizontal */
uniform float uMirror;
/** amplitude das parciais da onda: 0 deixa só o contorno liso */
uniform float uWave;
/**
 * 0 luz nas laterais; acima de 0, uma onda só, de lado a lado, nessa fração da altura.
 * Negativo põe a linha acima da borda de cima: sobra só a luz escorrendo pelas ranhuras.
 */
uniform float uHorizon;
uniform float uDpr;

out vec4 fragColor;

const float PI = 3.14159265;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/**
 * Altura da onda de luz, em pixels, para uma distância x da borda.
 *
 * O contorno sobe da borda para dentro, como na referência; as parciais por cima
 * dão o desenho de som. U é a largura da composição, V a escala vertical e A a
 * escala da amplitude.
 */
float waveLine(float x, float U, float V, float A, float seed) {
  float t = uTime * 0.15;
  float k = x / U;
  float contour = cos(clamp(k, 0.0, 1.0) * PI);
  float partials =
      0.5 * sin(k * 4.1 + seed + t * 2.0)
    + 0.25 * sin(k * 9.3 - seed * 1.7 - t * 3.1)
    + 0.35 * (noise(vec2(k * 3.0 + seed * 5.0, t)) - 0.5);
  return V * 0.3 + A * (0.14 * contour + 0.05 * partials * uWave);
}

/**
 * Desvio vertical, em pixels, da onda que cruza a largura inteira (modo horizonte).
 * A amplitude cresce e cai ao longo da linha, como uma fala em rajadas.
 */
float horizonLine(float x, float W, float A, float seed) {
  float t = uTime * 0.15;
  float k = x / W;
  float bursts = 0.2 + 0.8 * smoothstep(0.25, 0.8, noise(vec2(k * 6.0 + seed, t * 0.5)));
  float partials =
      0.5 * sin(k * 13.0 + seed + t * 2.0)
    + 0.3 * sin(k * 29.0 - seed * 1.7 - t * 3.1)
    + 0.5 * (noise(vec2(k * 18.0 + seed * 5.0, t)) - 0.5);
  return A * 0.16 * partials * bursts * uWave;
}

/** Linha luminosa com a cortina de luz escorrendo para baixo dela. */
float lightLine(float d, float A, float V, float tail) {
  float core = exp(-abs(d) / (A * 0.016)) * 0.8 + exp(-abs(d) / (A * 0.07)) * 0.25;
  float curtain = smoothstep(-A * 0.03, A * 0.01, d) * exp(-max(d, 0.0) / (V * tail));
  return core + curtain * 0.75;
}

/**
 * Luz de uma lateral em coordenadas locais: x a partir da borda, y a partir do
 * topo. Devolve o foco do canto em glow e a onda (linha, cortina e eco) em wave.
 */
void sideLight(vec2 q, float U, float V, float A, float seed, out float glow, out float wave) {
  // O foco fica acima da onda, mas some perto da borda de cima: ali mora o
  // logotipo do menu, que não pode se perder na luz.
  vec2 corner = (q - vec2(-0.12 * U, 0.14 * V)) / vec2(U * 0.72, V * 0.3);
  glow = exp(-dot(corner, corner) * 1.6) * smoothstep(0.02 * V, 0.2 * V, q.y);

  float reach = smoothstep(1.25 * U, 0.1 * U, q.x);

  float main = lightLine(q.y - waveLine(q.x, U, V, A, seed), A, V, 0.16);
  float echoY = waveLine(q.x * 1.1 + U * 0.2, U, V, A, seed + 2.7) + V * 0.42;
  float echo = lightLine(q.y - echoY, A, V, 0.12);

  wave = (main + echo * 0.45) * reach;
}

void main() {
  vec2 fragPx = gl_FragCoord.xy / uDpr;
  vec2 sizePx = uResolution / uDpr;
  // y cresce para baixo, como no CSS
  vec2 px = vec2(fragPx.x, sizePx.y - fragPx.y);

  // Seções muito altas repetem a composição espelhada, sem costura.
  float P = min(sizePx.y, 1100.0);
  float m = mod(px.y, 2.0 * P);
  float y = m < P ? m : 2.0 * P - m;

  // Escalas: a composição acompanha a largura para não invadir o centro.
  float U = min(P, max(sizePx.x * mix(0.3, 0.42, uSpread), 240.0));
  float V = min(P, U * 2.6);
  float A = min(V, U * 1.2);

  // --- ranhuras: cada uma é uma lente que amplia um trecho da cena ---
  float step = max(uFluteWidth, 2.0);
  float cell = floor(px.x / step);
  float t = fract(px.x / step);
  // A imagem atravessa a ranhura e volta rápido na junção, sem corte seco:
  // é o que deixa a borda de cada ranhura macia, como na referência.
  float g = t < 0.88 ? t / 0.88 : 1.0 - smoothstep(0.88, 1.0, t);
  float lens = pow(g, 1.15) - 0.5;
  float magnify = 1.0 + 2.4 * clamp(uStrength, 0.0, 1.5);
  float sx = (cell + 0.5) * step + lens * step * magnify;

  float glowL = 0.0;
  float waveL = 0.0;
  float glowR = 0.0;
  float waveR = 0.0;
  if (uSides.x > 0.0) sideLight(vec2(sx, y), U, V, A, 0.0, glowL, waveL);
  if (uSides.y > 0.0) {
    sideLight(vec2(sizePx.x - sx, mix(P - y, y, uMirror)), U, V, A, 4.3, glowR, waveR);
  }

  // Modo horizonte: a mesma linha de som, deitada de lado a lado, com um eco abaixo.
  float waveH = 0.0;
  if (uHorizon != 0.0) {
    float base = uHorizon * sizePx.y;
    waveH = lightLine(px.y - base - horizonLine(sx, sizePx.x, A, 1.3), A, V, 0.07);
    // O eco só entra quando a linha está à vista; com ela fora da borda, ele apareceria sozinho.
    if (uHorizon > 0.0) {
      float lineEcho = lightLine(px.y - base - A * 0.2 - horizonLine(sx * 1.07 + 90.0, sizePx.x, A, 4.0), A, V, 0.05);
      waveH += lineEcho * 0.35;
    }
  }

  // cada ranhura deixa passar um pouco mais ou menos luz
  float flute = 0.8 + 0.4 * hash(vec2(cell, 7.1));
  float glow = (glowL * uSides.x + glowR * uSides.y) * uStrength;
  float wave = (waveL * uSides.x + waveR * uSides.y + waveH) * uStrength * flute;

  vec3 color = uBg;
  color = mix(color, uColorB, clamp(glow * 0.75, 0.0, 1.0));
  color = mix(color, uColorA, clamp(glow * glow * 0.45 + wave * 0.7, 0.0, 1.0));
  color = mix(color, uColorC, clamp(wave * wave * 0.6, 0.0, 1.0));

  // filete de luz na borda de entrada e sombra na saída, só onde há luz
  float lit = clamp(glow * 0.2 + wave * 0.8, 0.0, 1.0);
  float rim = pow(1.0 - t, 14.0);
  float seam = smoothstep(0.9, 1.0, t);
  color = mix(color, uColorC, rim * lit * 0.25);
  color = mix(color, uBg, seam * lit * 0.2);

  // --- grão ---
  color += (hash(fragPx) - 0.5) * uGrain;

  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`

export const FLUTED_GLASS_VERTEX = /* glsl */ `#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);
}
`
