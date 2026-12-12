import React, { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTENT, ROUTES } from './data/content'
import { Navbar } from './components/Navbar'
import { HomePage } from './components/HomePage'
import { PageShell } from './components/PageShell'
import { ScienceSection } from './components/ScienceSection'
import { PlatformSection } from './components/PlatformSection'
import { ProductsSection } from './components/ProductsSection'
import { QcGmpSection } from './components/QcGmpSection'
import { PedigreePage } from './components/PedigreePage'
import { InquiryPage } from './components/InquiryPage'
import { Footer } from './components/Footer'
import { MonarchButterflyEntrance } from './components/MonarchButterflyIntro'

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en'
  const params = new URLSearchParams(window.location.search)
  return params.get('lang') === 'zh' ? 'zh' : 'en'
}

function getPageFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return 'home'
  const match = ROUTES.find((r) => r.path === clean)
  return match ? match.id : 'home'
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage)
  const [currentPage, setCurrentPage] = useState(() =>
    typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'home'
  )
  const [butterflyFlightKey, setButterflyFlightKey] = useState(1)

  const t = CONTENT[lang]

  const handleLanguageChange = useCallback((targetLang) => {
    setLang(targetLang)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      if (targetLang === 'zh') {
        url.searchParams.set('lang', 'zh')
      } else {
        url.searchParams.delete('lang')
      }
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
    }
  }, [])

  const navigateTo = useCallback((pageId) => {
    setCurrentPage(pageId)
    const targetPath =
      pageId === 'home' ? '/' : ROUTES.find((r) => r.id === pageId)?.path || '/'
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      const nextUrl = `${targetPath}${url.search}${url.hash}`
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
        window.history.pushState({ pageId }, '', nextUrl)
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname))
      setLang(getInitialLanguage())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title =
      lang === 'en'
        ? 'Shenzhen Huolishizu Biotechnology | Intact 300 kDa Native Triple-Helix Collagen'
        : '深圳活力十足生物科技 | 完整 300 kDa 天然三螺旋活性再生胶原'
  }, [lang])

  const renderPage = () => {
    if (currentPage === 'home') {
      return (
        <HomePage
          t={t}
          lang={lang}
          onNavigate={navigateTo}
          onReplayButterfly={() => setButterflyFlightKey((k) => k + 1)}
        />
      )
    }

    return (
      <PageShell pageId={currentPage} t={t} onNavigate={navigateTo}>
        {currentPage === 'science' && <ScienceSection t={t} lang={lang} />}
        {currentPage === 'platform' && <PlatformSection t={t} lang={lang} />}
        {currentPage === 'products' && (
          <ProductsSection t={t} lang={lang} onNavigate={navigateTo} />
        )}
        {currentPage === 'qc-gmp' && <QcGmpSection t={t} />}
        {currentPage === 'pedigree' && <PedigreePage t={t} />}
        {currentPage === 'inquiry' && <InquiryPage t={t} lang={lang} />}
      </PageShell>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#16202A] font-sans flex flex-col">
      {/* Opening Signature Artist Monarch Butterfly Flight (echoing HQ butterfly facade) */}
      <MonarchButterflyEntrance flightKey={butterflyFlightKey} />

      <Navbar
        lang={lang}
        setLang={handleLanguageChange}
        t={t}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer t={t} lang={lang} onNavigate={navigateTo} />
    </div>
  )
}
