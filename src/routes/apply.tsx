import { createFileRoute } from '@tanstack/react-router'
import { PolicyTypesComparison } from '../components/PolicyTypes'

export const Route = createFileRoute('/apply')({
  head: () => ({
    meta: [
      { title: 'Apply for Life Insurance | Tamika Harris' },
      { name: 'description', content: 'Start your life insurance request online. Fill out the secure form and licensed broker Tamika Harris, appointed in multiple states, will compare options and follow up. Consultations by appointment only.' },
    ],
  }),
  component: ApplyPage,
})

const securityPoints = [
  {
    icon: '✅',
    title: 'What the application covers',
    color: 'green',
    items: [
      'Your name and contact information',
      'Date of birth and gender',
      'Coverage type you are interested in',
      'General health questions',
      'Beneficiary information (who you want to protect)',
    ],
  },
  {
    icon: '🔒',
    title: 'Why some details are required',
    color: 'blue',
    items: [
      'Social Security Number — for the carrier\'s MIB underwriting check',
      'Driver\'s license number — for identity verification',
      'Bank or payment information — to set up your premium once approved',
      'Every detail is submitted securely through the carrier\'s application',
    ],
  },
]

function ApplyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Apply for Life Insurance</h1>
          <p className="text-blue-100 text-xl mb-2">No phone call required. No obligation. Apply online at your own pace.</p>
          <p className="text-blue-200 text-sm">Fill out the form below. Tamika will review your request, compare carriers, and reach out with your options.</p>
        </div>
      </section>

      {/* Security / Trust Callout */}
      <section className="py-10 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-6 text-gray-800">Your Information Is Safe — Here's What to Expect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {securityPoints.map((section) => (
              <div
                key={section.title}
                className={`rounded-xl p-5 border-2 ${section.color === 'green' ? 'border-green-200 bg-green-50' : 'border-blue-200 bg-blue-50'}`}
              >
                <h3 className={`font-bold mb-3 ${section.color === 'green' ? 'text-green-800' : 'text-blue-800'}`}>
                  {section.icon} {section.title}
                </h3>
                <ul className="space-y-1.5">
                  {section.items.map((item) => (
                    <li key={item} className={`text-sm flex items-start gap-2 ${section.color === 'green' ? 'text-green-700' : 'text-blue-700'}`}>
                      <span className="mt-0.5 shrink-0">{section.color === 'green' ? '✓' : '🔒'}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
            <h3 className="font-bold text-blue-800 mb-2">📋 Why this information is requested</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-blue-700">
              <div>
                <strong>SSN:</strong> Required by insurance carriers for the MIB (Medical Information Bureau) underwriting check — a standard industry process for every life insurance application.
              </div>
              <div>
                <strong>Driver's License:</strong> Used by carriers to verify your identity as part of the formal application.
              </div>
              <div>
                <strong>Bank / Payment Info:</strong> Used to set up your premium payment so your coverage can take effect once your policy is approved.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy types explained — so applicants choose the right coverage */}
      <PolicyTypesComparison />

      {/* Jotform Embed */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Start Your Life Insurance Request</h2>
            <p className="text-gray-600">Complete the form below. Tamika will review your information and follow up with your options.</p>
          </div>

          <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <iframe
              id="JotFormIFrame-261586628167166"
              title="Insurance Application — Tamika Harris"
              src="https://form.jotform.com/261586628167166"
              width="100%"
              style={{ minHeight: '900px', border: 'none' }}
              scrolling="yes"
              allow="geolocation; microphone; camera"
            />
          </div>

          <p className="mt-6 text-center text-xs text-gray-400 max-w-2xl mx-auto">
            Submitting this form does not guarantee approval, coverage, rates, or eligibility. Coverage is subject to carrier underwriting, state availability, application review, policy approval, and premium payment. This is a coverage request only — Tamika Harris will contact you to discuss your options.
          </p>
        </div>
      </section>
    </>
  )
}
