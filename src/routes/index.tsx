import { Link, createFileRoute } from '@tanstack/react-router'
import { PolicyTypesComparison } from '../components/PolicyTypes'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Life Insurance & Wealth Protection | Tamika Harris, Licensed Broker' },
      { name: 'description', content: 'Compare life insurance and wealth-building options with licensed broker Tamika Harris, RN and Navy Veteran. Term life, whole life, child life insurance, final expense, IUL, and annuities. Licensed in multiple states. Consultations by appointment only.' },
    ],
  }),
  component: HomePage,
})

const coverageTypes = [
  {
    icon: '🛡️',
    title: 'Term Life Insurance',
    desc: 'Straightforward coverage for a set period — 10, 20, or 30 years. Great for income replacement and mortgage protection.',
    link: '/apply',
  },
  {
    icon: '🏦',
    title: 'Whole Life Insurance',
    desc: 'Permanent coverage that builds cash value over time. Your policy lasts your entire lifetime.',
    link: '/apply',
  },
  {
    icon: '👶',
    title: 'Child Life Insurance',
    desc: 'Lock in low rates for your child today. Builds cash value and protects their future insurability.',
    link: '/child-life',
  },
  {
    icon: '🌹',
    title: 'Final Expense',
    desc: 'Covers funeral, burial, and end-of-life costs so your family is not left with unexpected bills.',
    link: '/final-expense',
  },
  {
    icon: '🏠',
    title: 'Mortgage Protection',
    desc: 'Protects your home and family if you pass away before the mortgage is paid off.',
    link: '/apply',
  },
  {
    icon: '📈',
    title: 'IUL & Annuities',
    desc: 'Grow tax-advantaged wealth, create retirement income, and protect what you have built.',
    link: '/iul-annuities',
  },
]

const niches = [
  { label: 'Nurses & Healthcare Workers', link: '/nurses', icon: '🩺' },
  { label: 'Parents & Families', link: '/parents', icon: '👨‍👩‍👧‍👦' },
  { label: 'Veterans', link: '/apply', icon: '🎖️' },
  { label: 'Single Parents', link: '/parents', icon: '💪' },
  { label: 'Seniors & Retirees', link: '/final-expense', icon: '🌟' },
  { label: 'Business Owners', link: '/apply', icon: '💼' },
]

const steps = [
  { num: '1', title: 'Choose Your Coverage', desc: 'Browse coverage types and select what fits your family\'s needs and budget.' },
  { num: '2', title: 'Complete the Request Form', desc: 'Fill out the secure online application at your own pace — no phone call required.' },
  { num: '3', title: 'Tamika Reviews & Compares', desc: 'As your licensed broker, Tamika shops multiple carriers and finds your best options.' },
  { num: '4', title: 'Get Your Coverage', desc: 'Tamika walks you through the final application and you get approved with the right carrier.' },
]

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-30" />
        </div>
        <div className="max-w-6xl mx-auto relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-amber-400/40 rounded-full px-4 py-1.5 text-sm mb-6 text-amber-200">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              Licensed Life Insurance Broker · Multiple States
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 leading-tight">
              Life Insurance<br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">Done Right</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
              Protect your family and the wealth you have worked to build, with coverage chosen around your goals — not a one-size-fits-all quote.
            </p>
            <p className="text-blue-200 mb-10 max-w-xl lg:mx-0 mx-auto">
              I help individuals, parents, nurses, veterans, and families explore term life, whole life, child life insurance, mortgage protection, final expense, IUL, and annuities coverage. Consultations are by appointment only.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/book"
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 px-8 py-4 rounded-xl font-bold text-lg hover:from-amber-300 hover:to-amber-400 transition-colors shadow-lg shadow-amber-500/20"
              >
                Book a Consultation
              </Link>
              <Link
                to="/apply"
                className="border-2 border-amber-400/50 text-amber-100 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-400/10 transition-colors"
              >
                Apply for Life Insurance
              </Link>
            </div>
            <p className="mt-6 text-blue-300 text-xs max-w-lg lg:mx-0 mx-auto">
              By appointment only. Submitting a request does not guarantee approval, coverage, rates, or eligibility.
            </p>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-md">
            <div className="absolute -inset-3 bg-gradient-to-tr from-amber-400/40 to-blue-400/20 rounded-3xl blur-xl" />
            <img
              src="/tamika-harris.jpg"
              alt="Tamika Harris, Licensed Life Insurance Broker, RN, and Navy Veteran"
              className="relative w-full rounded-3xl border border-amber-400/30 shadow-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-gray-50 border-b border-gray-200 py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {['✅ Licensed & Appointed in Multiple States', '🏥 RN · Navy Veteran · Life Insurance Broker', '🔒 Secure, Confidential Application', '📅 Consultations By Appointment Only', '🔍 Shops Multiple Carriers for You'].map((item) => (
            <span key={item} className="font-medium">{item}</span>
          ))}
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Coverage Options</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Find the right type of coverage for your situation. Click any card to start your request.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((c) => (
              <Link
                key={c.title}
                to={c.link as any}
                className="group p-6 rounded-2xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all bg-white"
              >
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-blue-700 transition-colors">{c.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
                <div className="mt-4 text-blue-600 text-sm font-semibold group-hover:underline">Learn more →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Policy types explained — what builds cash value, what doesn't */}
      <PolicyTypesComparison />

      {/* Who I Help */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Who I Specialize In Helping</h2>
            <p className="text-gray-600">As a Nurse and Navy Veteran, I understand the unique needs of people in specific situations.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {niches.map((n) => (
              <Link
                key={n.label}
                to={n.link as any}
                className="flex items-center gap-3 bg-white rounded-xl p-4 border border-blue-100 hover:border-blue-400 hover:shadow-md transition-all"
              >
                <span className="text-2xl">{n.icon}</span>
                <span className="font-semibold text-sm text-gray-800">{n.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How It Works</h2>
            <p className="text-gray-600">You do not have to figure it out alone. The process is simple.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Tamika */}
      <section className="py-16 px-4 bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[auto_1fr] gap-10 items-center">
          <div className="relative mx-auto w-56 shrink-0">
            <div className="absolute -inset-2 bg-gradient-to-tr from-amber-400/40 to-blue-400/20 rounded-2xl blur-lg" />
            <img
              src="/tamika-harris.jpg"
              alt="Tamika Harris, Licensed Life Insurance Broker"
              className="relative w-full rounded-2xl border border-amber-400/30 shadow-xl object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">
              Meet <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">Tamika Harris</span>
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-6">
              Registered Nurse. Navy Veteran. Licensed Life Insurance Broker in multiple states. I combine my background in healthcare and service with expertise in life insurance to help individuals and families make smart, informed coverage decisions.
            </p>
            <p className="text-blue-200 mb-8">
              You do not have to figure it out alone. Complete the request form below, and I will review your information, compare available options, and help you apply with a carrier that may fit your situation.
            </p>
            <Link
              to="/book"
              className="inline-block bg-gradient-to-r from-amber-400 to-amber-500 text-blue-950 px-8 py-4 rounded-xl font-bold text-lg hover:from-amber-300 hover:to-amber-400 transition-colors shadow-lg shadow-amber-500/20"
            >
              Book Your Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* SEO keyword content (subtle) */}
      <section className="py-12 px-4 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">Life Insurance & Wealth Protection — Coverage for Every Stage of Life</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-600 text-sm leading-relaxed">
            <p>
              Whether you are protecting your income, your children, your mortgage, or the wealth you have built, Tamika Harris can help you compare your options. As a licensed life insurance broker appointed in multiple states, she works with multiple carriers to find coverage that fits your goals — including <strong>term life insurance</strong>, <strong>whole life insurance</strong>, <strong>child life insurance</strong>, and <strong>final expense insurance</strong>.
            </p>
            <p>
              Tamika specializes in helping <strong>nurses</strong>, veterans, parents, and families who value protecting what matters most. If you are a single mom, a healthcare worker, a veteran, or someone approaching retirement, there is a strategy that may work for your situation. Consultations are by appointment only — <Link to="/book" className="font-semibold text-blue-700 underline hover:text-blue-800">reserve your time</Link> to get started.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
