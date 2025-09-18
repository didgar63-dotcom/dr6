import '../../app/globals.css'
import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function LangLayout({ children, params }: { children: React.ReactNode, params: { lang: string } }) {
  const lang = params.lang || 'fa'
  const dir = lang === 'en' ? 'ltr' : 'rtl'
  return (
    <html lang={lang} dir={dir}>
      <body className={dir === 'rtl' ? 'rtl' : 'ltr'}>
        <Header currentLang={lang} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
