import { Link, createFileRoute } from '@tanstack/react-router'
import { TermRopCallout } from '../components/PolicyTypes'

export const Route = createFileRoute('/child-life')({
  head: () => ({
    meta: [
      { title: 'Child Life Insurance | Tamika Harris' },
      { name: 'description', content: 'Child life insurance to lock in low rates today, build cash value, and protect your child\'s future insurability. Licensed in multiple states. Book a consultation with broker Tamika Harris.' },
      { name: 'keywords', content: 'child life insurance, life insurance for children, juvenile life insurance, life insurance for kids, whole life insurance children' },
    ],
  }),
  component: ChildLifePage,
})

const benefits = [
  {
    icon: '🔒',
    title: 'Lock In Low Rates Forever',
    desc: 'Children qualify for the lowest rates available. The rate they get today stays the same for life — even if their health changes later.',
  },
  {
    icon: '💰',
    title: 'Builds Cash Value',
    desc: 'Whole life policies for children accumulate cash value over time. That money can be borrowed for college, a first car, or a down payment.',
  },
  {
    icon: '🏥',
    title: 'Guarantees Future Insurability',
    desc: 'Even if your child develops a health condition later in life, their coverage is already in place. No medical exam required to keep it.',
  },
  {
    icon: '👶',
    title: 'Rates That Stay Low for Life',
    desc: 'Coverage for a child locks in a low rate while they are young. The younger they are, the lower the premium they keep for life.',
  },
  {
    icon: '🎓',
    title: 'Transfers to Them at 18',
    desc: 'The policy can be transferred to your child when they become an adult. They own it, they benefit from the cash value you built.',
  },
  {
    icon: '❤️',
    title: 'Covers the Unthinkable',
    desc: 'No parent wants to think about it. But if the worst happens, burial costs and grief leave should not be a financial burden on your family.',
  },
]

const faqs = [
  {
    q: 'How old does my child need to be?',
    a: 'Many carriers offer child life insurance starting from 14 days old up to age 17. The younger you start, the lower the lifetime premium.',
  },
  {
    q: 'How much coverage should I get?',
    a: 'Common amounts range from $10,000 to $50,000. Tamika will help you figure out what makes sense for your budget and goals.',
  },
  {
    q: 'Is a medical exam required?',
    a: 'Usually not for child policies. Most are issued based on a simple health questionnaire — no needles, no doctors\' offices.',
  },
  {
    q: 'Can I add a child rider to my own policy?',
    a: 'Yes. Many parent policies allow you to add a child rider that covers all your children at a very low additional cost.',
  },
  {
    q: 'What happens when my child turns 18?',
    a: 'The policy can be transferred to your child as the owner. They keep the low rate you locked in when they were young.',
  },
]

function ChildLifePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-teal-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-700/50 border border-green-400/40 rounded-full px-4 py-1.5 text-sm mb-6">
            👶 Child Life Insurance · Multiple States
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            Child Life Insurance
          </h1>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Give your child a financial head start. Lock in low rates today that stay with them for life — even if their health changes later.
          </p>
          <Link
            to="/apply"
            className="inline-block bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
          >
            Apply for Child Life Insurance
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center">Why Parents Are Choosing Child Life Insurance</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">It's not just about the worst case. Child life insurance is a smart financial tool for building your child's future.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-green-400 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-green-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Common Questions</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl p-6 border border-green-100">
                <h3 className="font-bold text-gray-900 mb-2">Q: {faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">A: {faq.a}</p>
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
          <h2 className="text-3xl font-bold mb-4">Start Your Child's Coverage Today</h2>
          <p className="text-gray-300 mb-6">
            The best time to get child life insurance is now. Every year you wait, rates increase. Book a consultation and Tamika will compare options and walk you through recommendations. Consultations are by appointment only.
          </p>
          <Link
            to="/book"
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors"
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
