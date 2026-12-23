import {footerLegal} from '@/config/site-nav'
import AskAiBar from './AskAiBar'
import FooterCta from './FooterCta'
import FooterGlass from './FooterGlass'
import FooterMotionGate from './FooterMotionGate'
import FooterTitle from './FooterTitle'
import FooterWordmark from './FooterWordmark'
import FooterWordmarkHover from './FooterWordmarkHover'
import {footerCopy} from './footer-copy'

const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/perfecting-ia/',
    size: 16,
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/perfecting.io',
    size: 17,
    path: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
]

/**
 * Rodapé no modelo da Rilla: é o único convite de fechamento das páginas.
 *
 * Título manifesto com o botão embaixo, à esquerda, e as páginas de produto à
 * direita, sobre o vidro canelado com a onda de luz
 * (o único efeito de onda do rodapé); abaixo, o logotipo da marca na largura
 * inteira, com as letras reagindo ao cursor; por último a barra com a parte
 * legal à esquerda e a busca nas IAs e as redes à direita. No
 * desktop, o título acende letra a letra e cada letra do logotipo gira em pé a
 * partir da linha de base conforme o rodapé entra na tela. Sem JavaScript, com
 * redução de movimento ou no mobile, tudo já nasce no estado final.
 *
 * No desktop o rodapé cabe inteiro numa tela: ocupa a altura da janela (até
 * 62rem), os respiros seguem a altura e o logotipo usa o espaço que sobra, sem
 * passar da largura do container. A altura precisa ser definida (não só
 * min-height) para o 100cqh do logotipo resolver; o min-h-min garante que, em
 * janela muito baixa, o rodapé cresça em vez de cortar a barra legal.
 */
export default function Footer() {
  return (
    <footer
      data-site-footer
      data-nav-surface="dark"
      className="site-footer relative isolate overflow-hidden text-night-text lg:flex lg:h-[min(100svh,62rem)] lg:min-h-min lg:flex-col"
    >
      <FooterGlass />
      <FooterMotionGate />

      {/* Topo em duas colunas alinhadas por cima: à esquerda o convite (título empilhado
          e o botão logo embaixo); à direita as páginas de produto. No celular, tudo
          empilhado no centro. O @container fica na coluna do título, porque a fonte
          dele segue a largura dessa coluna. */}
      <div className="container pt-20 lg:pt-[clamp(3rem,9svh,8rem)]">
        <div className="flex flex-col items-center gap-12 text-center lg:flex-row lg:items-start lg:justify-between lg:text-left">
          <div className="flex w-full min-w-0 flex-col items-center gap-8 lg:max-w-[66%] lg:items-start">
            <div className="@container w-full">
              <FooterTitle />
            </div>
            <FooterCta demoLabel={footerCopy.cta} />
          </div>
        </div>
      </div>

      {/* O logotipo na largura inteira; as letras sobem e acendem sob o cursor */}
      <div className="container mt-16 lg:mt-0 lg:flex lg:flex-1 lg:flex-col lg:pt-[clamp(2rem,5svh,5rem)]">
        <FooterWordmark />
        <FooterWordmarkHover />
      </div>

      {/* Barra final numa linha: à esquerda a parte legal (marca, privacidade, termos e
          cookies); à direita a busca nas IAs e as redes. */}
      <div className="container">
        <div className="mt-6 flex flex-col items-center justify-between gap-6 border-t border-night-border py-8 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-night-muted">
            <span>{footerCopy.copyright}</span>
            {footerLegal.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-night-text">
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <AskAiBar />
            <div className="flex items-center gap-2">
              {SOCIAL.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-night-muted transition-colors hover:border-white/35 hover:text-night-text"
                >
                  <svg width={social.size} height={social.size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
