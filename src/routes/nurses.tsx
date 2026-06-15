import { Link, createFileRoute } from '@tanstack/react-router'
import { TermRopCallout } from '../components/PolicyTypes'

export const Route = createFileRoute('/nurses')({
  head: () => ({
    meta: [
      { title: 'Life Insurance for Nurses | Tamika Harris, RN & Licensed Broker' },
      { name: 'description', content: 'Life insurance designed for nurses and healthcare workers. As a Registered Nurse and licensed broker in multiple states, Tamika Harris understands the unique needs of healthcare professionals. Book a consultation today.' },
      { name: 'keywords', content: 'life insurance for nurses, life insurance for healthcare workers, life insurance RN, nurse life insurance policy, life insurance for nurses multiple states' },
    ],
  }),
  component: NursesPage,
})

const benefits = [
  {
    icon: '💉',
    title: 'Understands Your Career',
    desc: 'As an RN herself, Tamika understands shift differentials, travel nursing income, per diem work, and how carriers view healthcare occupations.',
  },
  {
    icon: '🏥',
    title: 'High-Risk Exposure Awareness',
    desc: 'Nurses face occupational health risks. Some carriers may rate those differently. Tamika knows which carriers are nurse-friendly.',
  },
  {
    icon: '💰',
    title: 'Maximize Your Coverage',
    desc: 'Nurses often have employer-provided group life, but it\'s usually not enough. Tamika helps you fill the gap with individual coverage you own.',
  },
  {
    icon: '⏰',
    title: 'Works Around Your Schedule',
    desc: 'No need to call during business hours. Submit your request online anytime — before a shift, after a shift, or on your day off.',
  },
]

const coverageTypes = [
  { name: 'Term Life Insurance', desc: 'Straightforward protection during your working years. Covers income replacement, mortgage, and family expenses.' },
  { name: 'Whole Life Insurance', desc: 'Permanent coverage that builds cash value. Great for nurses who want lifelong protection.' },
  { name: 'Mortgage Protection', desc: 'Covers your home loan if you pass away — keeping your family in their home.' },
  { name: 'Final Expense Insurance', desc: 'Covers funeral and burial costs so your family is not burdened.' },
  { name: 'IUL (Indexed Universal Life)', desc: 'Grow tax-advantaged cash value tied to market index performance, with downside protection.' },
]

function NursesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-teal-700/50 border border-teal-400/40 rounded-full px-4 py-1.5 text-sm mb-6">
            🩺 Specialized Coverage · Nurses & Healthcare Workers · Multiple States
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            Life Insurance for<br />Nurses
          </h1>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            From a Registered Nurse and Navy Veteran who is also a licensed life insurance broker — I understand your career, your risks, and your family's needs.
          </p>
          <Link
            to="/apply"
            className="inline-block bg-white text-teal-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-50 transition-colors shadow-lg"
          >
            Apply for Life Insurance
          </Link>
        </div>
      </section>

      {/* Video */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Watch: Indexed Universal Life (IUL) Explained</h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            A short walkthrough from Tamika — a fellow Registered Nurse — explaining how an Indexed
            Universal Life (IUL) policy works and how it can build cash value for you and your family.
          </p>

          {/* IUL-only disclaimer */}
          <div className="max-w-2xl mx-auto mb-8 text-left bg-amber-50 border border-amber-300 rounded-xl p-5">
            <p className="text-sm text-amber-900 leading-relaxed">
              <strong>Please note:</strong> This video explains <strong>Indexed Universal Life (IUL)</strong> only.
              The cash-value growth shown here applies to IUL — it does <strong>not</strong> apply to
              term life or any other policy type. <strong>Term insurance (including Term with Return of
              Premium) does not build cash value.</strong> Not every policy builds cash value, so when
              you apply, be sure to choose the coverage type that gives you what you are expecting.{' '}
              <Link to="/apply" className="font-semibold underline hover:text-amber-950">
                See how the policy types compare
              </Link>{' '}
              before you choose.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-lg bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-auto"
            >
              <source src="/iul-nurse-webinar.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Why Nurses Need Coverage */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">Why Nurses Need More Than Employer Coverage</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Most employer-provided group life insurance is 1–2x your annual salary. That's rarely enough to replace years of income for your family. Individual life insurance you own travels with you — even if you change hospitals, go travel nursing, or leave the bedside.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-teal-400 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Options */}
      <section className="py-16 px-4 bg-teal-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Coverage Options for Nurses</h2>
          <div className="space-y-4">
            {coverageTypes.map((c) => (
              <div key={c.name} className="flex gap-4 p-5 bg-white rounded-xl border border-teal-100">
                <div className="w-2 bg-teal-600 rounded-full shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900">{c.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Return of Premium option */}
      <TermRopCallout />

      {/* About Tamika */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-4">🩺🎖️</div>
          <h2 className="text-3xl font-bold mb-4">From One Healthcare Professional to Another</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Tamika Harris is a Registered Nurse, a Navy Veteran, and a licensed life insurance broker in multiple states. She brings a unique perspective to life insurance — combining clinical knowledge with financial expertise to help nurses and healthcare workers make smart coverage decisions.
          </p>
          <p className="text-gray-400 mb-8 text-sm">
            You spent your career protecting others. Let Tamika help protect you and your family.
          </p>
          <Link
            to="/apply"
            className="inline-block bg-teal-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-colors"
          >
            Start My Life Insurance Request
          </Link>
        </div>
      </section>

      {/* SEO content */}
      <section className="py-12 px-4 bg-white border-t">
        <div className="max-w-4xl mx-auto text-sm text-gray-600 leading-relaxed">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Life Insurance for Nurses — What You Need to Know</h2>
          <p className="mb-3">
            As a nurse, you face unique considerations when it comes to <strong>life insurance for healthcare workers</strong>. Your occupation is stable and respected by most carriers, but your shift schedule, income structure (hourly vs. salary, night differentials, travel nursing contracts), and occupational health exposures can affect how carriers underwrite your policy.
          </p>
          <p>
            Tamika Harris specializes in helping nurses find <strong>the right life insurance</strong> — including term life, whole life, and IUL policies that fit a nurse's income and lifestyle. Whether you are an RN, LVN, CNA, travel nurse, or work in another healthcare role, book a consultation to get started. Consultations are by appointment only.
          </p>
        </div>
      </section>
    </>
  )
}
