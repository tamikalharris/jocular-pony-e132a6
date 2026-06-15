import { Link, createFileRoute } from '@tanstack/react-router'
import { TermRopCallout } from '../components/PolicyTypes'

export const Route = createFileRoute('/final-expense')({
  head: () => ({
    meta: [
      { title: 'Final Expense & Burial Insurance | Tamika Harris' },
      { name: 'description', content: 'Final expense insurance to cover funeral and burial costs so your family is not left with unexpected bills. No medical exam required for most plans. Licensed in multiple states. By appointment only.' },
      { name: 'keywords', content: 'final expense insurance, burial insurance, funeral insurance, senior life insurance, final expense coverage multiple states' },
    ],
  }),
  component: FinalExpensePage,
})

const features = [
  { icon: '✅', title: 'No Medical Exam Required', desc: 'Most final expense policies are issued based on a short health questionnaire — no doctors\' visits, no blood draws.' },
  { icon: '💰', title: 'Fixed Premiums That Never Increase', desc: 'Your premium stays the same for the life of the policy. It never increases, even as you age.' },
  { icon: '⚡', title: 'Quick Approval Process', desc: 'Many final expense policies can be approved in days — not weeks. Coverage can start quickly.' },
  { icon: '🏦', title: 'Cash Value Benefit', desc: 'Like all whole life insurance, final expense policies build cash value you can borrow against if needed.' },
  { icon: '🌹', title: 'Covers More Than Funerals', desc: 'Funds can be used for any end-of-life expenses: medical bills, credit cards, or anything your family needs.' },
  { icon: '👨‍👩‍👧', title: 'Protects Your Family', desc: 'The average funeral costs $8,000–$15,000. Final expense insurance keeps that bill from falling on your loved ones.' },
]

const whoIsItFor = [
  { label: 'Ages 50–85', icon: '🌟' },
  { label: 'Seniors & Retirees', icon: '🏡' },
  { label: 'Fixed Income Households', icon: '💵' },
  { label: 'Anyone Without Existing Life Insurance', icon: '📋' },
  { label: 'Those Who Want to Protect Their Family', icon: '❤️' },
  { label: 'Individuals With Health Conditions', icon: '🏥' },
]

const costInfo = [
  { label: 'Average funeral cost', value: '$8,000 – $15,000' },
  { label: 'Typical final expense coverage amount', value: '$5,000 – $25,000' },
  { label: 'Monthly premium starting at (varies by age/health)', value: '~$30 – $100/mo' },
  { label: 'Medical exam required?', value: 'Usually No' },
]

function FinalExpensePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-900 via-rose-800 to-pink-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-rose-700/50 border border-rose-400/40 rounded-full px-4 py-1.5 text-sm mb-6">
            🌹 Final Expense Insurance · Multiple States
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            Final Expense<br />& Burial Insurance
          </h1>
          <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Give your family the gift of peace of mind. Final expense insurance covers funeral, burial, and end-of-life costs — so your loved ones are not left with unexpected bills during an already difficult time.
          </p>
          <Link
            to="/apply"
            className="inline-block bg-white text-rose-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-rose-50 transition-colors shadow-lg"
          >
            Apply for Final Expense Coverage
          </Link>
        </div>
      </section>

      {/* Cost Context */}
      <section className="py-10 px-4 bg-rose-50 border-b border-rose-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-6 text-gray-800">The Cost of Not Having Coverage</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {costInfo.map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-4 border border-rose-100 text-center">
                <div className="font-bold text-rose-700 text-lg mb-1">{item.value}</div>
                <div className="text-xs text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center">Why Final Expense Insurance Makes Sense</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">Simple, dependable, and available to most people regardless of health status.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-rose-400 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is It For */}
      <section className="py-16 px-4 bg-rose-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Who Is Final Expense Insurance For?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {whoIsItFor.map((w) => (
              <div key={w.label} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-rose-100">
                <span className="text-2xl">{w.icon}</span>
                <span className="font-semibold text-sm text-gray-800">{w.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Return of Premium option */}
      <TermRopCallout />

      {/* CTA */}
      <section className="py-16 px-4 bg-gray-900 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Don't Leave Your Family With That Burden</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Final expense insurance is one of the most compassionate things you can do for the people you love. Book a consultation and Tamika will walk you through options that fit your age, health, and goals. Consultations are by appointment only.
          </p>
          <Link
            to="/book"
            className="inline-block bg-rose-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-colors"
          >
            Book a Consultation
          </Link>
          <p className="mt-4 text-gray-500 text-xs">
            Submitting this form does not guarantee approval, coverage, rates, or eligibility.
          </p>
        </div>
      </section>
    </>
  )
}
