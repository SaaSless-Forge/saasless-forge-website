import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

const fieldClass =
  'w-full border-0 border-b-2 border-brand-outline bg-brand-surfaceHighest px-4 py-3 text-white placeholder-brand-outline/50 focus:border-brand-amber focus:outline-none focus:ring-0 transition-colors'
const labelClass =
  'block text-xs font-heading font-bold uppercase tracking-widest text-white/80 mb-2'

// `example` is the build the visitor asked about, or null for the full list.
export function ReferenceRequestDialog({ open, onOpenChange, example }) {
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFailed(false)
    const formData = new FormData(e.target)
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })
      if (!response.ok) throw new Error(`status ${response.status}`)
      setSubmitted(true)
    } catch {
      setFailed(true)
    }
  }

  const handleClose = (value) => {
    onOpenChange(value)
    if (!value) {
      setTimeout(() => {
        setSubmitted(false)
        setFailed(false)
      }, 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-brand-surfaceContainer border-2 border-brand-outlineVariant sm:max-w-md">
        {submitted ? (
          <div className="text-center py-6">
            <h3 className="text-2xl font-heading font-bold text-white">
              Request received
            </h3>
            <p className="mt-3 text-muted-foreground">
              We check with each client before sharing their details, then
              email you who to call.
            </p>
            <Button
              onClick={() => handleClose(false)}
              className="mt-6 bg-brand-amber hover:bg-brand-amberHover text-brand-amberDark font-semibold"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-heading font-bold text-white">
                {example ? 'Ask for a reference' : 'Ask for our references'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {example
                  ? `Tell us where to send it and we will connect you with the client behind ${example}.`
                  : 'Tell us where to send it and we will email you a list of clients you can call.'}
              </DialogDescription>
            </DialogHeader>

            <form
              name="reference-request"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="mt-4 space-y-4"
            >
              <input type="hidden" name="form-name" value="reference-request" />
              <input type="hidden" name="example" value={example || 'Full list'} />
              <p className="hidden">
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>

              <div>
                <label htmlFor="ref-name" className={labelClass}>
                  Name
                </label>
                <input
                  type="text"
                  id="ref-name"
                  name="name"
                  required
                  className={fieldClass}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="ref-email" className={labelClass}>
                  Email
                </label>
                <input
                  type="email"
                  id="ref-email"
                  name="email"
                  required
                  className={fieldClass}
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label htmlFor="ref-company" className={labelClass}>
                  Company
                </label>
                <input
                  type="text"
                  id="ref-company"
                  name="company"
                  className={fieldClass}
                  placeholder="Your company (optional)"
                />
              </div>

              {failed && (
                <p className="text-sm text-red-400" role="alert">
                  That did not send. Please try again, or email
                  hello@saaslessforge.com.
                </p>
              )}

              <Button
                type="submit"
                className="w-full bg-brand-amber hover:bg-brand-amberHover text-brand-amberDark font-semibold py-6"
              >
                {example ? 'Ask for this reference' : 'Send me the list'}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
