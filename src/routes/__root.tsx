import { HeadContent, Link, Scripts, createRootRoute, useRouter } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'description', content: 'Life insurance and wealth protection with licensed broker Tamika Harris — RN and Navy Veteran. Term life, whole life, child life insurance, final expense, IUL, and annuities for individuals and families who value protecting what they have built. Licensed in multiple states. By appointment only.' },
      { title: 'Life Insurance & Wealth Protection | Tamika Harris, Licensed Broker' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/nurses', label: 'For Nurses' },
  { to: '/parents', label: 'For Parents' },
  { to: '/child-life', label: 'Child Life' },
  { to: '/final-expense', label: 'Final Expense' },
  { to: '/iul-annuities', label: 'IUL & Annuities' },
  { to: '/book', label: 'Book a Consultation', highlight: true },
  { to: '/apply', label: 'Apply Now', highlight: true },
]

function Nav() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-950 ring-2 ring-amber-400 rounded-full flex items-center justify-center">
              <span className="text-amber-300 font-bold text-sm">TH</span>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-gray-900 text-sm">Tamika Harris</div>
              <div className="text-xs text-blue-700">Licensed Life Insurance Broker</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              (link as any).highlight ? (
                <Link
                  key={link.to}
                  to={link.to}
                  className="ml-2 bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-gray-600 hover:text-blue-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
                  activeProps={{ className: 'text-blue-700 bg-blue-50' }}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile apply button */}
          <Link
            to="/apply"
            className="lg:hidden bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile nav */}
        <nav className="lg:hidden flex gap-1 pb-3 overflow-x-auto">
          {navLinks.slice(0, -1).map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="whitespace-nowrap text-gray-600 hover:text-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 transition-colors"
              activeProps={{ className: 'text-blue-700 bg-blue-50' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-950 ring-2 ring-amber-400 rounded-full flex items-center justify-center">
                <span className="text-amber-300 font-bold text-xs">TH</span>
              </div>
              <span className="text-white font-semibold">Tamika Harris</span>
            </div>
            <p className="text-sm leading-relaxed">Licensed Life Insurance Broker · RN · Navy Veteran · Licensed in Multiple States</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Coverage Types</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/nurses" className="hover:text-white transition-colors">Life Insurance for Nurses</Link></li>
              <li><Link to="/parents" className="hover:text-white transition-colors">Life Insurance for Parents</Link></li>
              <li><Link to="/child-life" className="hover:text-white transition-colors">Child Life Insurance</Link></li>
              <li><Link to="/final-expense" className="hover:text-white transition-colors">Final Expense Insurance</Link></li>
              <li><Link to="/iul-annuities" className="hover:text-white transition-colors">IUL & Annuities</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Get Started</h4>
            <Link
              to="/apply"
              className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors mb-3"
            >
              Apply for Life Insurance
            </Link>
            <p className="text-xs leading-relaxed">Submitting the form does not guarantee approval, coverage, rates, or eligibility. Coverage is subject to carrier underwriting, state availability, application review, policy approval, and premium payment.</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-xs text-center">
          © {new Date().getFullYear()} Tamika Harris, Licensed Life Insurance Broker. All rights reserved. · Licensed in Multiple States
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ fontFamily: 'Inter, sans-serif' }}>
      <head>
        <HeadContent />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
