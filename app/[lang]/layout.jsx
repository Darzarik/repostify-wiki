import Link from 'next/link'
import { Layout, Navbar } from 'nextra-theme-docs'
import { getPageMap } from 'nextra/page-map'
import { LangSwitch } from '../components/LangSwitch'

const VALID_LOCALES = ['en', 'ru', 'uk', 'es', 'pt', 'de', 'fr', 'tr', 'pl', 'ja']

export async function generateStaticParams() {
  return VALID_LOCALES.map((lang) => ({ lang }))
}

const UI_TEXT = {
  en: {
    tocTitle: 'On This Page',
    backToTop: 'Back to top',
    rights: 'All rights reserved.',
    links: [
      { slug: 'setup', label: 'Quick Start' },
      { slug: 'commands', label: 'Commands' },
      { slug: 'forwarding', label: 'Forwarding' },
      { slug: 'platforms', label: 'Platforms' },
      { slug: 'privacy', label: 'Privacy Policy' },
      { slug: 'terms', label: 'Terms of Service' },
    ],
  },
  ru: {
    tocTitle: 'На этой странице',
    backToTop: 'Наверх',
    rights: 'Все права защищены.',
    links: [
      { slug: 'setup', label: 'Быстрый старт' },
      { slug: 'commands', label: 'Команды' },
      { slug: 'forwarding', label: 'Пересылка' },
      { slug: 'platforms', label: 'Платформы' },
      { slug: 'privacy', label: 'Конфиденциальность' },
      { slug: 'terms', label: 'Условия' },
    ],
  },
  uk: {
    tocTitle: 'На цій сторінці',
    backToTop: 'Догори',
    rights: 'Усі права захищено.',
    links: [
      { slug: 'setup', label: 'Швидкий старт' },
      { slug: 'commands', label: 'Команди' },
      { slug: 'forwarding', label: 'Пересилання' },
      { slug: 'platforms', label: 'Платформи' },
      { slug: 'privacy', label: 'Конфіденційність' },
      { slug: 'terms', label: 'Умови' },
    ],
  },
  es: {
    tocTitle: 'En esta página',
    backToTop: 'Volver arriba',
    rights: 'Todos los derechos reservados.',
    links: [
      { slug: 'setup', label: 'Inicio rápido' },
      { slug: 'commands', label: 'Comandos' },
      { slug: 'forwarding', label: 'Reenvío' },
      { slug: 'platforms', label: 'Plataformas' },
      { slug: 'privacy', label: 'Privacidad' },
      { slug: 'terms', label: 'Términos' },
    ],
  },
  pt: {
    tocTitle: 'Nesta página',
    backToTop: 'Voltar ao topo',
    rights: 'Todos os direitos reservados.',
    links: [
      { slug: 'setup', label: 'Início rápido' },
      { slug: 'commands', label: 'Comandos' },
      { slug: 'forwarding', label: 'Encaminhamento' },
      { slug: 'platforms', label: 'Plataformas' },
      { slug: 'privacy', label: 'Privacidade' },
      { slug: 'terms', label: 'Termos' },
    ],
  },
  de: {
    tocTitle: 'Auf dieser Seite',
    backToTop: 'Nach oben',
    rights: 'Alle Rechte vorbehalten.',
    links: [
      { slug: 'setup', label: 'Schnellstart' },
      { slug: 'commands', label: 'Befehle' },
      { slug: 'forwarding', label: 'Weiterleitung' },
      { slug: 'platforms', label: 'Plattformen' },
      { slug: 'privacy', label: 'Datenschutz' },
      { slug: 'terms', label: 'Nutzungsbedingungen' },
    ],
  },
  fr: {
    tocTitle: 'Sur cette page',
    backToTop: 'Haut de page',
    rights: 'Tous droits réservés.',
    links: [
      { slug: 'setup', label: 'Démarrage' },
      { slug: 'commands', label: 'Commandes' },
      { slug: 'forwarding', label: 'Transfert' },
      { slug: 'platforms', label: 'Plateformes' },
      { slug: 'privacy', label: 'Confidentialité' },
      { slug: 'terms', label: 'Conditions' },
    ],
  },
  tr: {
    tocTitle: 'Bu sayfada',
    backToTop: 'Yukarı çık',
    rights: 'Tüm hakları saklıdır.',
    links: [
      { slug: 'setup', label: 'Hızlı Başlangıç' },
      { slug: 'commands', label: 'Komutlar' },
      { slug: 'forwarding', label: 'Yönlendirme' },
      { slug: 'platforms', label: 'Platformlar' },
      { slug: 'privacy', label: 'Gizlilik' },
      { slug: 'terms', label: 'Koşullar' },
    ],
  },
  pl: {
    tocTitle: 'Na tej stronie',
    backToTop: 'Powrót na górę',
    rights: 'Wszelkie prawa zastrzeżone.',
    links: [
      { slug: 'setup', label: 'Szybki start' },
      { slug: 'commands', label: 'Komendy' },
      { slug: 'forwarding', label: 'Przekazywanie' },
      { slug: 'platforms', label: 'Platformy' },
      { slug: 'privacy', label: 'Prywatność' },
      { slug: 'terms', label: 'Regulamin' },
    ],
  },
  ja: {
    tocTitle: 'このページの内容',
    backToTop: 'トップへ戻る',
    rights: 'All rights reserved.',
    links: [
      { slug: 'setup', label: 'クイックスタート' },
      { slug: 'commands', label: 'コマンド' },
      { slug: 'forwarding', label: '転送' },
      { slug: 'platforms', label: '対応プラットフォーム' },
      { slug: 'privacy', label: 'プライバシー' },
      { slug: 'terms', label: '利用規約' },
    ],
  },
}

function WhiteMark({ size = 24 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        d="M 56 32 H 142 A 58 58 0 0 1 142 148 H 84 V 216 A 8 8 0 0 1 76 224 H 56 A 8 8 0 0 1 48 216 V 40 A 8 8 0 0 1 56 32 Z M 84 68 V 112 H 142 A 22 22 0 0 0 142 68 Z"
      />
      <path
        fill="#FFFFFF"
        d="M 100 164 H 144 A 8 8 0 0 1 149.7 166.3 L 204.3 221 A 4 4 0 0 1 201.5 224 H 164 A 8 8 0 0 1 158.3 221.7 L 100 164 Z"
      />
    </svg>
  )
}

export default async function LangLayout({ children, params }) {
  const { lang: rawLang } = await params
  const lang = VALID_LOCALES.includes(rawLang) ? rawLang : 'en'
  const ui = UI_TEXT[lang]
  const pageMap = await getPageMap(`/${lang}`)

  const logo = (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: '#FFFFFF',
        letterSpacing: '-0.01em',
      }}
    >
      <WhiteMark size={26} />
      <span>Repostify</span>
    </span>
  )

  const navbar = (
    <Navbar logo={logo} logoLink={`/${lang}/`}>
      <LangSwitch currentLang={lang} />
    </Navbar>
  )

  const footer = (
    <footer className="rp-footer">
      <div className="rp-footer-inner">
        <div className="rp-footer-brand">
          <WhiteMark size={18} />
          <strong>Repostify</strong>
          <span>© 2026 {ui.rights}</span>
        </div>
        <nav className="rp-footer-links" aria-label="Footer">
          {ui.links.map((item) => (
            <Link key={item.slug} href={`/${lang}/${item.slug}/`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )

  return (
    <Layout
      navbar={navbar}
      pageMap={pageMap}
      footer={footer}
      search={null}
      editLink={null}
      feedback={{ content: null }}
      darkMode={false}
      copyPageButton={false}
      toc={{ title: ui.tocTitle, backToTop: ui.backToTop }}
      nextThemes={{ defaultTheme: 'dark', forcedTheme: 'dark' }}
    >
      {children}
    </Layout>
  )
}
