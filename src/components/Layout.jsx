import { Outlet } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloating from './WhatsAppFloating'

export default function Layout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-amber-50">
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  )
}
