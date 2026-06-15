import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { TermRopCallout } from '../components/PolicyTypes'

export const Route = createFileRoute('/iul-annuities')({
  head: () => ({
    meta: [
      { title: 'IUL & Annuities | Tamika Harris, Licensed Broker' },
      { name: 'description', content: 'Indexed Universal Life (IUL) and annuities. Grow tax-advantaged wealth, create retirement income, and protect your savings. Licensed in multiple states. Request a personalized illustration from broker Tamika Harris.' },
      { name: 'keywords', content: 'IUL, indexed universal life insurance, annuities, tax-free retirement income, retirement planning, wealth building life insurance' },
    ],
  }),
  component: IULAnnuitiesPage,
})

const products = [
  {
    id: 'iul',
    icon: '📈',
    title: 'IUL — Indexed Universal Life',
    subtitle: 'Grow wealth. Protect your gains. Leave a legacy.',
    color: 'blue',
    description: 'An IUL policy builds cash value linked to a stock market index (like the S&P 500) — with a floor so you never lose money when the market drops. It also provides a death benefit for your family.',
    benefits: [
      'Market-linked growth with downside protection (0% floor)',
      'Tax-free cash value accumulation',
      'Tax-free loans against your cash value in retirement',
      'Death benefit for your beneficiaries',
      'Flexible premiums and coverage amounts',
    ],
    bestFor: ['People who want to build retirement wealth tax-free', 'Those who maxed out their 401(k) or IRA', 'Business owners and high earners', 'Parents who want to leave a legacy'],
  },
  {
    id: 'annuity',
    icon: '🏦',
    title: 'Annuities',
    subtitle: 'Guaranteed income you can never outlive.',
    color: 'green',
    description: 'An annuity is a contract with an insurance company that converts your savings into a guaranteed income stream — for a set period or for life. It\'s the closest thing to a pension you can create for yourself.',
    benefits: [
      'Guaranteed income for life or a set term',
      'Tax-deferred growth while accumulating',
      'Protection from market losses (fixed annuities)',
      'Potential for market-linked growth (indexed annuities)',
      'Options for spousal continuation income',
    ],
    bestFor: ['People approaching retirement', 'Those who want guaranteed income they can\'t outlive', 'Individuals rolling over a 401(k) or IRA', 'Anyone worried about running out of money in retirement'],
  },
]

const goals = [
  { id: 'tax-free-income', label: 'Generate Tax-Free Retirement Income', icon: '💰' },
  { id: 'grow-wealth', label: 'Grow My Wealth with Market Protection', icon: '📈' },
  { id: 'guaranteed-income', label: 'Create Guaranteed Lifetime Income', icon: '🔒' },
  { id: 'legacy', label: 'Leave a Tax-Free Legacy for My Family', icon: '👨‍👩‍👧' },
  { id: 'rollover', label: 'Roll Over a 401(k) or IRA', icon: '🔄' },
  { id: 'not-sure', label: "I'm Not Sure — Help Me Decide", icon: '🤔' },
]

// Sources that can fund an annuity or IUL without a large cash deposit from your bank
const rolloverSources = [
  '401(k) or 403(b) from a current or former employer',
  'Traditional, Roth, SEP, or SIMPLE IRA',
  'TSP (Thrift Savings Plan) — common for veterans and federal workers',
  'Pension lump-sum distribution',
  'An existing annuity (transferred tax-free via a 1035 exchange)',
  'A maturing CD or savings you would rather not move all at once',
]

// What Tamika needs from you to start a rollover or transfer
const rolloverChecklist = [
  {
    title: 'The type of account you are moving',
    desc: 'For example a 401(k), IRA, 403(b), TSP, pension, or an existing annuity. This tells Tamika whether the money is pre-tax (qualified) or already-taxed (non-qualified) so the transfer stays tax-free.',
  },
  {
    title: 'Where the money is held today',
    desc: 'The name of the current company or custodian (e.g. Fidelity, Vanguard, Empower, your pension administrator). A recent statement is the easiest way to share this.',
  },
  {
    title: 'The approximate balance',
    desc: 'A rough amount is fine to start. There is no minimum cash deposit from your own bank — the rollover funds the policy.',
  },
  {
    title: 'Whether you still work for that employer',
    desc: 'If the account is with a current employer, Tamika will check whether an in-service rollover is allowed. Accounts from a former employer can almost always be moved.',
  },
  {
    title: 'A recent account statement',
    desc: 'One recent statement showing the account number and balance lets Tamika prepare the transfer paperwork for you to sign — the receiving carrier requests the funds directly, so the money never passes through your hands.',
  },
]

function IULForm({ productId }: { productId: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState('')
  const [consent, setConsent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    monthlyBudget: '',
    currentSavings: '',
    notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!consent) return
    try {
      await fetch('/api/illustration-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, selectedGoal, productId, tcpaConsent: consent }),
      })
    } catch {
      // Fail silently — show confirmation regardless
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-bold text-green-800 mb-3">Illustration Request Received!</h3>
        <p className="text-green-700 leading-relaxed">
          Thank you! Tamika Harris will review your information and email you a personalized{' '}
          {productId === 'iul' ? 'IUL' : 'annuity'} illustration based on your goals and budget.
          Once you review the illustration, she will walk you through the final application process.
        </p>
        <p className="text-green-600 text-sm mt-4">
          Expect a response within 1–2 business days.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Goal Selection */}
      <div>
        <label className="block font-semibold mb-3 text-gray-800">What is your primary goal?</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {goals.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedGoal(g.id)}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left text-sm font-medium transition-all ${
                selectedGoal === g.id
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : 'border-gray-200 text-gray-700 hover:border-blue-300'
              }`}
            >
              <span className="text-xl">{g.icon}</span>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            placeholder="your@email.com"
          />
          <p className="text-xs text-gray-500 mt-1">This is where Tamika will send your illustration.</p>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            placeholder="(555) 000-0000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Your Age *</label>
          <input
            type="number"
            name="age"
            required
            min={18}
            max={80}
            value={form.age}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            placeholder="Your age"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Monthly Budget *</label>
          <select
            name="monthlyBudget"
            required
            value={form.monthlyBudget}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="">Select a range</option>
            <option value="100-249">$100 – $249 / month</option>
            <option value="250-499">$250 – $499 / month</option>
            <option value="500-999">$500 – $999 / month</option>
            <option value="1000+">$1,000+ / month</option>
            <option value="lump-sum">Lump sum / rollover</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-700">Existing Savings / Rollover Amount</label>
          <select
            name="currentSavings"
            value={form.currentSavings}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="">Select a range (optional)</option>
            <option value="under-25k">Under $25,000</option>
            <option value="25k-100k">$25,000 – $100,000</option>
            <option value="100k-250k">$100,000 – $250,000</option>
            <option value="250k+">$250,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1 text-gray-700">Additional Notes or Questions</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
          placeholder="Anything else you want Tamika to know before preparing your illustration..."
        />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-700">
        <strong>What happens next:</strong> Tamika will review your information and email you a personalized illustration showing projected values. This is not a binding quote — it is an educational illustration. Once you review it and want to move forward, Tamika will help you complete the formal application.
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
        <strong>Already comfortable with what you want to put in each month?</strong> You don't have to wait for an illustration to get started. Go ahead and{' '}
        <Link to="/apply" className="font-semibold underline hover:text-amber-900">fill out the application</Link>{' '}
        now — once you're approved, Tamika will review the final illustration with you before you sign anything.
      </div>

      {/* TCPA consent — required */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="tcpaConsent"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 rounded border-gray-300 text-blue-700 focus:ring-blue-500"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            <strong className="text-gray-800">Consent to contact (required).</strong> By checking this box, I give Tamika Harris and her agency express permission to contact me at the phone number and email address provided — including by phone call, text message (SMS), and email — regarding life insurance and related financial products. I understand these communications may be made using automated technology, that consent is not a condition of any purchase, that message and data rates may apply, and that I can opt out at any time by replying STOP or asking to be removed.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={!consent}
        className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Request My Illustration →
      </button>

      <p className="text-xs text-gray-400 text-center">
        Submitting this form does not guarantee approval, coverage, rates, or eligibility. Illustrations are hypothetical and not a guarantee of future performance.
      </p>
    </form>
  )
}

function IULAnnuitiesPage() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null)

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-700/50 border border-indigo-400/40 rounded-full px-4 py-1.5 text-sm mb-6">
            📈 IUL & Annuities · Wealth Building · Multiple States
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            IUL & Annuities
          </h1>
          <p className="text-xl text-indigo-100 mb-4 max-w-2xl mx-auto leading-relaxed">
            Build tax-advantaged wealth, protect your retirement savings, and create income you can never outlive.
          </p>
          <p className="text-indigo-200 mb-10 max-w-xl mx-auto">
            Tell Tamika your goal and she will email you a personalized illustration — no phone call required. Already know what you want to contribute each month? You can{' '}
            <Link to="/apply" className="font-semibold text-white underline hover:text-indigo-100">apply now</Link>{' '}
            and review your final illustration before you sign.
          </p>
        </div>
      </section>

      {/* Product Selection */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">Choose Your Product</h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">Select the product that matches your goals. Then fill out the illustration request form and Tamika will email you a personalized analysis.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className={`rounded-2xl border-2 p-8 cursor-pointer transition-all ${
                  activeProduct === product.id
                    ? product.color === 'blue'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
                onClick={() => setActiveProduct(product.id)}
              >
                <div className="text-5xl mb-4">{product.icon}</div>
                <h3 className="text-xl font-extrabold mb-1">{product.title}</h3>
                <p className={`text-sm font-semibold mb-3 ${product.color === 'blue' ? 'text-blue-600' : 'text-green-600'}`}>
                  {product.subtitle}
                </p>
                <p className="text-gray-700 text-sm mb-5 leading-relaxed">{product.description}</p>

                <h4 className="font-semibold text-sm mb-2 text-gray-800">Key Benefits:</h4>
                <ul className="space-y-1 mb-5">
                  {product.benefits.map((b) => (
                    <li key={b} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <h4 className="font-semibold text-sm mb-2 text-gray-800">Best For:</h4>
                <ul className="space-y-1">
                  {product.bestFor.map((b) => (
                    <li key={b} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className={`mt-0.5 shrink-0 ${product.color === 'blue' ? 'text-blue-500' : 'text-green-500'}`}>→</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-6 w-full py-3 rounded-xl font-bold text-sm transition-colors ${
                    activeProduct === product.id
                      ? product.color === 'blue'
                        ? 'bg-blue-600 text-white'
                        : 'bg-green-600 text-white'
                      : product.color === 'blue'
                        ? 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                        : 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
                  }`}
                  onClick={(e) => { e.stopPropagation(); setActiveProduct(product.id) }}
                >
                  {activeProduct === product.id ? '✓ Selected — Fill Out Form Below' : `Request ${product.id === 'iul' ? 'IUL' : 'Annuity'} Illustration`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding without a large lump sum — rollover */}
      <section className="py-16 px-4 bg-indigo-50 border-t border-indigo-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              🔄 No large cash deposit required
            </div>
            <h2 className="text-3xl font-bold mb-3">Don't Want to Move a Large Lump Sum From Your Bank?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              You don't have to. Most people fund an annuity or IUL by rolling over retirement money they already have — not by writing a big check from their checking account. A rollover or transfer moves those funds directly to the new carrier, so it stays tax-free and never passes through your hands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-indigo-100 p-7">
              <h3 className="font-bold text-lg mb-4 text-gray-900">Money you can roll over</h3>
              <ul className="space-y-2.5">
                {rolloverSources.map((s) => (
                  <li key={s} className="text-sm text-gray-700 flex items-start gap-2.5">
                    <span className="text-indigo-500 mt-0.5 shrink-0">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-indigo-100 p-7">
              <h3 className="font-bold text-lg mb-4 text-gray-900">What Tamika needs to get it started</h3>
              <ul className="space-y-4">
                {rolloverChecklist.map((item) => (
                  <li key={item.title}>
                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mt-0.5">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white border border-indigo-200 rounded-xl p-5 text-sm text-gray-700 mt-8 leading-relaxed">
            <strong className="text-gray-900">How a rollover works:</strong> Tamika prepares the transfer paperwork, the receiving insurance carrier requests the funds directly from your current account, and your new annuity or IUL is funded — with no early-withdrawal taxes or penalties when it is done as a direct rollover or 1035 exchange. You can also combine a rollover with smaller monthly contributions if you'd like to keep adding to it over time.
          </div>
        </div>
      </section>

      {/* Illustration Request Form */}
      {activeProduct && (
        <section className="py-16 px-4 bg-gray-50 border-t border-gray-200">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">
                Request Your {activeProduct === 'iul' ? 'IUL' : 'Annuity'} Illustration
              </h2>
              <p className="text-gray-600">
                Tamika will email you a personalized illustration showing projected values based on your age, budget, and goals. No obligation.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <IULForm productId={activeProduct} />
            </div>
          </div>
        </section>
      )}

      {!activeProduct && (
        <section className="py-10 px-4 bg-indigo-50 border-t border-indigo-100 text-center">
          <p className="text-indigo-700 font-semibold">
            ↑ Select IUL or Annuity above to request your personalized illustration
          </p>
        </section>
      )}

      {/* Return of Premium option — for visitors comparing against term */}
      <TermRopCallout />

      {/* Process Explanation */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">How the Illustration Process Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { num: '1', title: 'You Submit the Form', desc: 'Tell Tamika your product interest, goals, age, and budget.' },
              { num: '2', title: 'Tamika Prepares Your Illustration', desc: 'She builds a personalized projection showing you estimated cash values, death benefit, and income potential over time.' },
              { num: '3', title: 'You Review the Illustration', desc: 'Tamika emails the illustration to you. You review it at your own pace — no pressure.' },
              { num: '4', title: 'You Decide — Then Apply', desc: 'If you want to move forward, Tamika submits your application with the carrier. She sends you the final approved illustration before anything is finalized.' },
            ].map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-bold mb-2 text-sm">{s.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
