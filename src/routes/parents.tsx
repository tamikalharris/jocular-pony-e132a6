import { Link, createFileRoute } from '@tanstack/react-router'
import { TermRopCallout } from '../components/PolicyTypes'

export const Route = createFileRoute('/parents')({
  head: () => ({
    meta: [
      { title: 'Life Insurance for Parents & Families | Tamika Harris' },
      { name: 'description', content: 'Life insurance for parents and families. Protect your children\'s future with term life, whole life, and family coverage plans. Licensed in multiple states. Consultations by appointment only.' },
      { name: 'keywords', content: 'life insurance for parents, life insurance for families, single mom life insurance, life insurance for single parents, family life insurance, life insurance for parents multiple states' },
    ],
  }),
  component: ParentsPage,
})

const reasons = [
  { icon: '🏠', title: 'Keep the Roof Over Their Heads', desc: 'Replace lost income and cover mortgage or rent so your children stay in their home.' },
  { icon: '🎓', title: 'Fund Their Education', desc: 'Ensure your children can go to college even if you are no longer here to pay for it.' },
  { icon: '🧒', title: 'Protect Every Child', desc: 'Coverage can extend to all your children, including adding child riders to your policy.' },
  { icon: '💼', title: 'Single Parent Protection', desc: 'If you are the sole provider, life insurance is even more critical. One income, one safety net.' },
  { icon: '❤️', title: 'Peace of Mind', desc: 'Knowing your family is covered lets you focus on being present — not worried about what-ifs.' },
  { icon: '💰', title: 'Coverage Built Around You', desc: 'Your policy is tailored to your family\'s income, goals, and the legacy you want to leave — not a generic plan.' },
]

const scenarios = [
  {
    title: 'Two-Income Household',
    desc: 'Both parents working? If one income disappears, your family may struggle to maintain their lifestyle. Life insurance bridges that gap.',
    icon: '👨‍👩‍👧',
  },
  {
    title: 'Single Parent',
    desc: 'As the sole provider, you carry everything. Life insurance ensures your children are financially protected if something happens to you.',
    icon: '💪',
  },
  {
    title: 'Stay-at-Home Parent',
    desc: 'The value of childcare, household management, and emotional support cannot be underestimated. Life insurance covers the cost to replace those services.',
    icon: '🏡',
  },
  {
    title: 'New Parent',
    desc: 'The best time to buy life insurance is when you are young and healthy. Locking in low rates now protects your growing family for decades.',
    icon: '🍼',
  },
]

function ParentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-700/50 border border-purple-400/40 rounded-full px-4 py-1.5 text-sm mb-6">
            👨‍👩‍👧‍👦 Family Coverage · Parents & Families · Multiple States
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            Life Insurance<br />for Parents & Families
          </h1>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Protect the people who depend on you most. Build life insurance that gives your children and family a financial safety net — no matter what.
          </p>
          <Link
            to="/apply"
            className="inline-block bg-white text-purple-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-colors shadow-lg"
          >
            Apply for Life Insurance
          </Link>
        </div>
      </section>

      {/* Why Parents Need Coverage */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center">Why Life Insurance Matters for Parents</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">Your family depends on you. Life insurance ensures they are protected even when you cannot be there.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-purple-400 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-bold mb-2">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="py-16 px-4 bg-purple-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Every Family Situation Is Different</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {scenarios.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 border border-purple-100">
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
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
          <h2 className="text-3xl font-bold mb-4">Your Children Deserve a Safety Net</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Book a consultation today. Tamika will compare options from multiple carriers and walk you through coverage recommendations that fit your family's situation. Consultations are by appointment only.
          </p>
          <Link
            to="/book"
            className="inline-block bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors"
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
