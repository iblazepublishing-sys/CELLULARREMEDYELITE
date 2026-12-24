import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ctaLinks, ailmentOptions, productLinks } from '../data/content.js'
import { trackCtaClick, trackFormSubmit } from '../lib/analytics.js'

const BUTTON_CLASSES =
  'apply-btn group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal px-6 py-4 text-base font-bold text-white shadow-premium transition-colors duration-200 hover:bg-teal-dark'

export default function ApplyQuiz() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [ailmentId, setAilmentId] = useState(null)
  const [hasBudget, setHasBudget] = useState(null)
  const [goal, setGoal] = useState('')

  const selected = ailmentOptions.find((option) => option.id === ailmentId)

  const whatsappHref = (() => {
    // This number is shared with Identity Rich, so the first line always
    // names the program, then every quiz answer on its own line.
    const message = [
      'Hi Rich, I just applied to Cellular Remedy Elite.',
      `Name: ${name.trim() || 'not specified'}`,
      `Dealing with: ${selected ? selected.label : 'not specified'}`,
      'Budget: I have at least $1,000 to start the 3-month program',
      `My goal: ${goal.trim() || 'not specified'}`,
      '',
      "What's the next step?",
    ].join('\n')
    return `${ctaLinks.whatsapp}?text=${encodeURIComponent(message)}`
  })()

  const productHref = (selected && productLinks[selected.product]) || ctaLinks.youtube

  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white/5 p-6 text-left ring-1 ring-white/10 sm:p-8">
      {step === 1 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-mint">Step 1 of 4</p>
          <h3 className="mt-2 text-lg font-extrabold text-white">What&rsquo;s your name?</h3>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your full name"
            className="mt-4 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-teal focus:outline-none"
          />
          <button
            type="button"
            disabled={!name.trim()}
            onClick={() => setStep(2)}
            className={`${BUTTON_CLASSES} mt-5 disabled:cursor-not-allowed disabled:opacity-40`}
          >
            Continue
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-mint">Step 2 of 4</p>
          <h3 className="mt-2 text-lg font-extrabold text-white">What are you dealing with?</h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {ailmentOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setAilmentId(option.id)
                  setStep(3)
                }}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-left text-sm font-semibold text-white transition-colors hover:border-teal hover:bg-white/10"
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-4 text-xs font-semibold text-gray-400 underline underline-offset-4 hover:text-white"
          >
            Back
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-mint">Step 3 of 4</p>
          <h3 className="mt-2 text-lg font-extrabold text-white">
            Do you have at least $1,000 to start the 3-month program?
          </h3>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => {
                setHasBudget(true)
                setStep(4)
              }}
              className="flex-1 rounded-lg bg-teal px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-dark"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => {
                setHasBudget(false)
                setStep(4)
              }}
              className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Not yet
            </button>
          </div>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-4 text-xs font-semibold text-gray-400 underline underline-offset-4 hover:text-white"
          >
            Back
          </button>
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-mint">Step 4 of 4</p>
          <h3 className="mt-2 text-lg font-extrabold text-white">What&rsquo;s your goal?</h3>
          <input
            type="text"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            placeholder="e.g. get my energy back, avoid surgery, feel normal again"
            className="mt-4 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-teal focus:outline-none"
          />

          {hasBudget && !goal.trim() ? (
            <button
              type="button"
              disabled
              className={`${BUTTON_CLASSES} mt-5 disabled:cursor-not-allowed disabled:opacity-40`}
            >
              Message Us On WhatsApp
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : hasBudget ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              onClick={() => {
                trackCtaClick('call-funnel', 'apply_now')
                trackFormSubmit('whatsapp')
              }}
              className={`${BUTTON_CLASSES} mt-5`}
            >
              Message Us On WhatsApp
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          ) : (
            <>
              <a
                href={productHref}
                target="_blank"
                rel="noopener"
                onClick={() => {
                  trackCtaClick('call-funnel', 'apply_now')
                  trackFormSubmit(selected?.product || 'youtube')
                }}
                className={`${BUTTON_CLASSES} mt-5`}
              >
                {selected?.product ? `See ${selected.product}` : 'Watch Free Content On YouTube'}
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-xs text-gray-400">
                Not ready yet?{' '}
                <a
                  href={ctaLinks.youtube}
                  target="_blank"
                  rel="noopener"
                  className="underline hover:text-white"
                >
                  Watch free content on our YouTube channel
                </a>{' '}
                until you are.
              </p>
            </>
          )}

          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-4 text-xs font-semibold text-gray-400 underline underline-offset-4 hover:text-white"
          >
            Back
          </button>
        </div>
      )}
    </div>
  )
}
