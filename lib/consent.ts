/**
 * Consentimento de cookies (LGPD, guia de cookies da ANPD).
 *
 * A escolha fica num cookie próprio, `perfecting_consent`, por 12 meses. Os
 * scripts de terceiros em app/AnalyticsProviders leem o mesmo cookie no
 * carregamento e escutam CONSENT_EVENT para reagir a uma escolha feita na
 * página:
 *
 * | Ferramenta     | Sem resposta / recusou               | Aceitou            |
 * |----------------|--------------------------------------|--------------------|
 * | GA4 + Ads      | Consent Mode negado: sinais sem cookie | cookies normais  |
 * | PostHog        | modo sem cookie (opt_out)            | cookies normais    |
 * | Apollo         | não carrega                          | carrega (marketing)|
 *
 * Ferramenta nova que grava algo no navegador: entra numa categoria aqui, na
 * tabela da /privacidade e em TRACKING_STORAGE, e CONSENT_VERSION sobe para o
 * banner voltar a perguntar a todo mundo.
 */

export const CONSENT_COOKIE = 'perfecting_consent'
export const CONSENT_VERSION = 1
/** Disparado em window com a escolha nova (detail: Consent). */
export const CONSENT_EVENT = 'perfecting:consent'
/** Disparado em window para reabrir o banner nas preferências. */
export const CONSENT_OPEN_EVENT = 'perfecting:consent-open'

const MAX_AGE_S = 60 * 60 * 24 * 365

export type Consent = {
  versao: number
  /** GA4 e PostHog com cookies. */
  analise: boolean
  /** Google Ads (conversão e remarketing) e Apollo. */
  marketing: boolean
  /** ISO da escolha, para registro. */
  data: string
}

export type ConsentChoice = Pick<Consent, 'analise' | 'marketing'>

/** Escolha válida e da versão atual; null quando o banner ainda precisa perguntar. */
export function getConsent(): Consent | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
  if (!match) return null
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1])) as Partial<Consent>
    if (parsed.versao !== CONSENT_VERSION) return null
    return {
      versao: CONSENT_VERSION,
      analise: parsed.analise === true,
      marketing: parsed.marketing === true,
      data: typeof parsed.data === 'string' ? parsed.data : '',
    }
  } catch {
    return null
  }
}

/**
 * Grava a escolha e avisa os scripts. Quem retira um consentimento que tinha
 * dado precisa da página recarregada: o Apollo já está rodando e os cookies do
 * GA, do Ads e do PostHog já existem, então eles são apagados antes do reload.
 */
export function setConsent(choice: ConsentChoice) {
  const previous = getConsent()
  const consent: Consent = {versao: CONSENT_VERSION, ...choice, data: new Date().toISOString()}
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}; Max-Age=${MAX_AGE_S}; Path=/; SameSite=Lax${secure}`

  const revoked =
    (previous?.analise && !choice.analise) || (previous?.marketing && !choice.marketing)
  if (revoked) {
    clearTrackingStorage(choice)
    location.reload()
    return
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, {detail: consent}))
}

export function openConsentPreferences() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}

/**
 * O que cada categoria grava no domínio do site (levantado em produção em
 * 22/11/2026). Cookies de terceiros (doubleclick.net, google.com, aplo-evnt.com)
 * não são acessíveis daqui: o Consent Mode negado e o Apollo fora da página
 * evitam que eles sejam criados.
 *
 * `raiz`: pode apagar também no domínio raiz (.perfecting.com.br). O `_ga` e o
 * `ph_…` ficam no raiz e são os mesmos do app.perfecting.com.br (mesmo GA, mesmo
 * token do PostHog): apagar ali derrubaria a sessão de análise de quem usa o
 * app. Sem consentimento eles ficam inertes no site, porque o GA com
 * analytics_storage negado e o PostHog sem cookie não leem nem escrevem neles.
 */
const TRACKING_STORAGE = {
  analise: {
    cookies: [
      {pattern: /^_ga($|_)/, raiz: false},
      {pattern: /^ph_/, raiz: false},
    ],
    storage: [/^ph_/, /^__ph/],
  },
  marketing: {
    cookies: [{pattern: /^_gcl_/, raiz: true}],
    storage: [/^_gcl_/, /^apolloAnonId$/, /^6a01f7a998bec0001d9da4bd_/],
  },
} as const

/**
 * Apaga o que as categorias não liberadas gravaram: na revogação e na primeira
 * visita de quem ainda carrega cookies de antes do banner.
 */
export function clearTrackingStorage(choice: ConsentChoice) {
  const groups = [
    !choice.analise && TRACKING_STORAGE.analise,
    !choice.marketing && TRACKING_STORAGE.marketing,
  ].filter((group) => group !== false)
  if (groups.length === 0) return

  const cookieRules = groups.flatMap((group) => [...group.cookies])
  const storagePatterns = groups.flatMap((group) => [...group.storage])

  // Sem Domain apaga o cookie só deste host; com Domain, o do domínio raiz.
  const rootDomain = `.${location.hostname.replace(/^www\./, '')}`
  for (const entry of document.cookie.split('; ')) {
    const name = entry.split('=')[0]
    const rule = cookieRules.find((candidate) => candidate.pattern.test(name))
    if (!rule) continue
    document.cookie = `${name}=; Max-Age=0; Path=/`
    if (rule.raiz) document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${rootDomain}`
  }

  for (const store of [safeStorage('localStorage'), safeStorage('sessionStorage')]) {
    if (!store) continue
    for (const key of Object.keys(store)) {
      if (storagePatterns.some((pattern) => pattern.test(key))) store.removeItem(key)
    }
  }
}

function safeStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    return window[kind]
  } catch {
    return null
  }
}

/**
 * Leitura do consentimento para os scripts inline (rodam antes do bundle).
 * Define `readPerfectingConsent()` → {analise, marketing} ou null. É função, e
 * não valor, porque PostHog e Apollo sobem com a página ociosa e a pessoa pode
 * ter escolhido nesse meio-tempo.
 */
export const READ_CONSENT_INLINE = `
  function readPerfectingConsent(){
    try {
      var m = document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);
      if (!m) return null;
      var c = JSON.parse(decodeURIComponent(m[1]));
      if (c.versao !== ${CONSENT_VERSION}) return null;
      return {analise: c.analise === true, marketing: c.marketing === true};
    } catch (e) { return null; }
  }
`
