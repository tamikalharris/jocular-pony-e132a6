import { Link } from '@tanstack/react-router'

/**
 * Shared policy-education building blocks.
 *
 * The key idea Tamika wants every visitor to understand before they apply:
 * NOT every life insurance policy builds cash value. Term (and Term with
 * Return of Premium) are pure protection — they do not build cash value the
 * way the IUL in her video does. These components make that distinction
 * explicit so applicants choose the right policy on the application.
 */

type PolicyType = {
  name: string
  tag: string
  buildsCashValue: boolean
  summary: string
  detail: string
}

export const policyTypes: PolicyType[] = [
  {
    name: 'Term Life Insurance',
    tag: 'Temporary protection',
    buildsCashValue: false,
    summary: 'The most straightforward coverage. Protects you for a set period — 10, 20, or 30 years.',
    detail:
      'Pure protection for a fixed number of years. If you pass away during the term, your family receives the death benefit. Term does NOT build cash value, and if you outlive the term the coverage simply ends — you do not get anything back.',
  },
  {
    name: 'Term Life with Return of Premium (ROP)',
    tag: 'Term — money back at the end',
    buildsCashValue: false,
    summary: 'Still term insurance, but if you outlive the term you get all of your premiums back.',
    detail:
      'Return of Premium is still TERM insurance — it covers you for a set period and does NOT build cash value along the way. The difference is that if you are still living when the term ends, the insurance company refunds the premiums you paid. Because of that refund, ROP costs more each month than standard term. You are trading a higher premium for the guarantee that the money comes back at the end if you do not use the policy.',
  },
  {
    name: 'Whole Life Insurance',
    tag: 'Permanent + cash value',
    buildsCashValue: true,
    summary: 'Lifelong coverage with a fixed premium that builds guaranteed cash value over time.',
    detail:
      'Permanent coverage that never expires as long as premiums are paid. It builds guaranteed cash value you can borrow against, and the premium never increases. Final expense and most child policies are forms of whole life.',
  },
  {
    name: 'Indexed Universal Life (IUL)',
    tag: 'Permanent + market-linked cash value',
    buildsCashValue: true,
    summary: 'Permanent coverage whose cash value grows tied to a market index, with a 0% floor.',
    detail:
      'This is the policy explained in Tamika’s video. An IUL builds cash value linked to a stock-market index (like the S&P 500) with a floor so you never lose money when the market drops, plus a death benefit. The cash value can be accessed tax-free in retirement. The growth shown in the video applies to IUL only — not to term policies.',
  },
  {
    name: 'Final Expense / Burial Insurance',
    tag: 'Permanent + cash value',
    buildsCashValue: true,
    summary: 'A small whole life policy designed to cover funeral and end-of-life costs.',
    detail:
      'A type of whole life insurance with a smaller benefit (typically $5,000–$25,000) made to cover funeral, burial, and final bills. It builds modest cash value and the premium never increases.',
  },
]

/**
 * Full, clearly-labeled description of every policy type with an explicit
 * "builds cash value?" indicator. Use on pages where people decide what to
 * apply for (home + apply).
 */
export function PolicyTypesComparison() {
  return (
    <section className="py-16 px-4 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold mb-3">Know Exactly What You Are Getting</h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Not every life insurance policy builds cash value. Before you apply and choose a
            coverage type, here is a plain-English breakdown of each policy and whether it builds
            cash value — so there are no surprises about what your policy does.
          </p>
        </div>

        {/* Cash-value-at-a-glance banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
          <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-amber-800 mb-2">Does NOT build cash value</h3>
            <p className="text-sm text-amber-800/90 leading-relaxed">
              Term Life and Term with Return of Premium are pure protection. They cover you for a
              set number of years and do not accumulate cash value.
            </p>
          </div>
          <div className="rounded-xl border-2 border-green-200 bg-green-50 p-5">
            <h3 className="font-bold text-green-800 mb-2">Builds cash value</h3>
            <p className="text-sm text-green-800/90 leading-relaxed">
              Whole Life, Indexed Universal Life (IUL), and Final Expense are permanent policies
              that build cash value over time.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {policyTypes.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="font-bold text-lg text-gray-900">{p.name}</h3>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {p.tag}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    p.buildsCashValue
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {p.buildsCashValue ? '✓ Builds cash value' : '✕ No cash value'}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-800 mb-1">{p.summary}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8 max-w-2xl mx-auto leading-relaxed">
          When you apply, you will choose your coverage type. If you are not sure which one fits your
          goals, that is okay — Tamika will help you pick before anything is finalized.{' '}
          <Link to="/apply" className="font-semibold text-blue-700 underline hover:text-blue-800">
            Start your application →
          </Link>
        </p>
      </div>
    </section>
  )
}

/**
 * Compact Return-of-Premium callout for every page, so visitors always see the
 * "get your money back, but it's still term" option no matter where they land.
 */
export function TermRopCallout() {
  return (
    <section className="py-12 px-4 bg-gray-50 border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-2xl">🔁</span>
            <h2 className="text-xl font-bold text-gray-900">
              Ask About Term with Return of Premium (ROP)
            </h2>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
              Still term · No cash value
            </span>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-3">
            Don't like the idea of paying for term insurance and getting nothing back if you outlive
            it? <strong>Return of Premium</strong> is a term policy that refunds every dollar of
            premium you paid if you are still living when the term ends. It{' '}
            <strong>costs more each month</strong> than standard term because of that refund — but at
            the end of the period, you get your premiums back.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Just remember: Return of Premium is <strong>still term insurance</strong>. It does not
            build cash value the way Whole Life or an IUL does — the benefit is the refund at the end
            of the term.{' '}
            <Link to="/apply" className="font-semibold text-blue-700 underline hover:text-blue-800">
              Ask Tamika about a Return of Premium quote when you apply.
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
