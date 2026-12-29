import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/sections/SectionWrapper'
import { ReferenceRequestDialog } from '@/components/ReferenceRequestDialog'
import { useContactForm } from '@/hooks/useContactForm'

const builds = [
  {
    title: 'Cleaning Ops',
    kind: 'Cleaning company',
    need: 'One place to run the week, from the schedule through to the money.',
    built: [
      'Week schedule and cleaner phone view with checklists',
      'Invoices built from the hours actually worked',
      'Financials: profit and loss, cash flow, money owed',
      'Client texts and a phone call log',
    ],
    href: '/work/cleaning-ops.html',
  },
  {
    title: 'Takeoff Software',
    kind: 'Construction company',
    need: 'Measure plans on screen and get a materials report without a tape or a spreadsheet.',
    built: [
      'Draw areas, lines and counts on the plan',
      'Sizes worked out from the drawing scale',
      'Materials per zone with a waste allowance',
      'Quantity summary by zone or by material',
    ],
    href: '/work/takeoff-software.html',
  },
  {
    title: 'Agency Platform',
    kind: 'Independent insurance agency',
    need: 'From first lead to the commission check, with the rule behind every dollar.',
    built: [
      'Prospecting board with follow-ups and booked appointments',
      'Sales tracker and each agent\u2019s day',
      'Book of business by agent and policy',
      'Commission payouts, exceptions and rate rules',
    ],
    href: '/work/commissions-tracker.html',
  },
  {
    title: 'Law Firm Client Portal',
    kind: 'Small law firm',
    need: 'Matters, documents, client approvals, leads and time in one place.',
    built: [
      'Client portal with a stage tracker',
      'Clients review and approve documents online',
      'Leads from first touch to signed client',
      'Time clock tied to each matter',
    ],
    href: '/work/law-firm-platform.html',
  },
  {
    title: 'Shop Task Board',
    kind: 'Auto repair business with two shops',
    need: 'One system that runs both shops, from the car on the lift to the numbers the owner watches. The four below are a small piece of what is in it.',
    built: [
      'Live board of every car by stage',
      'Tasks the system creates itself when a number slips',
      'Loaner cars: where each one is and whether the fleet pays for itself',
      'Every repair order checked before it is billed',
    ],
    more: [
      'Shop data foundation',
      'Loaner vehicle management',
      'Repair order auditor',
      'Parts document reconciliation',
      'Live workflow board',
      'Inspection quality and consistency',
      'Task management and accountability',
      'Executive dashboard and KPIs',
      'Win back and declined work recovery',
      'Profitability and P&L',
      'Employee hub, performance and goals',
      'Owner and manager command center',
      'Capacity and production planning',
      'Marketing attribution',
      'Forecasting and goal pace',
      'Vendor and overhead savings',
      'Parts pricing',
      'Parts purchasing and warranty',
      'SOPs, training and knowledge',
      'Customer retention',
      'Goals and scorecards',
    ],
    href: '/work/auto-shop-tasks.html',
  },
  {
    title: 'Order Hub',
    kind: 'Print shop with two locations',
    need: 'Every order moving step by step, with nothing lost between the front desk and production.',
    built: [
      'Orders, quotes and purchase orders in one view',
      'Step-by-step order progress',
      'Production calendar',
      'Customer approval page with no login',
    ],
    href: '/work/order-hub.html',
  },
  {
    title: 'Daily Membership App',
    kind: 'Faith-based audio membership',
    need: 'A phone app members open every day, with plans for one person or a whole family.',
    built: [
      'Home feed of what is new today and this week',
      'Player with a queue, favorites and downloads',
      'Individual and family membership plans',
      'Built as a phone app for iPhone and Android',
    ],
    href: '/work/daily-membership-app.html',
  },
  {
    title: 'Multi-Business Platform',
    kind: 'Marketing agency serving local businesses',
    need: 'Many independent businesses on one screen, each answered within seconds of a new lead.',
    built: [
      'Health score for every business',
      'Setup checklists that tick themselves',
      'Leads with time to first text',
      'Automatic text to every new lead',
    ],
    href: '/work/multi-business-platform.html',
  },
]

export default function OurWork() {
  const { openContactForm } = useContactForm()
  // undefined = closed, null = the full list, a string = one example.
  const [referenceFor, setReferenceFor] = useState(undefined)

  return (
    <div className="min-h-screen">
      <SectionWrapper dark id="work-hero">
        <motion.div
          className="max-w-4xl text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-brand-amber mb-8 uppercase tracking-tight">
            Our Work
          </h1>
          <p className="text-sm sm:text-base text-brand-secondary leading-relaxed max-w-2xl mb-8">
            Software shaped to how each business runs. These are a few of the
            things we built this year, each a working copy of the real screens.
            Click in and try it. The names and numbers inside are made up.
          </p>
          <Button onClick={() => setReferenceFor(null)}>
            Ask for a list of references
          </Button>
          <p className="text-xs text-brand-outline leading-relaxed max-w-xl mt-4">
            We leave company names off this page. Ask, and we will email you
            clients you can call.
          </p>
        </motion.div>
      </SectionWrapper>

      <SectionWrapper id="work-list" borderTop>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {builds.map((build, index) => (
            <motion.div
              key={build.title}
              className="flex flex-col bg-brand-surfaceHigh p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
            >
              <p className="text-xs uppercase tracking-widest text-brand-outline mb-3">
                {build.kind}
              </p>
              <h2 className="text-2xl font-heading font-bold text-white mb-3 uppercase tracking-wide">
                {build.title}
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed mb-5">
                {build.need}
              </p>
              <ul className="space-y-2 mb-8">
                {build.built.map((item) => (
                  <li key={item} className="text-sm text-brand-outline leading-relaxed flex gap-3">
                    <span className="mt-2 w-1.5 h-1.5 bg-brand-amber flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              {build.more && (
                <details className="mb-8 -mt-3">
                  <summary className="cursor-pointer text-xs font-heading font-bold uppercase tracking-widest text-brand-secondary hover:text-white transition-colors">
                    See all {build.more.length} modules
                  </summary>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {build.more.map((item) => (
                      <li key={item} className="text-xs text-brand-outline leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href={build.href}
                  className="group inline-flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-wide text-brand-amber"
                >
                  Try the example
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
                <button
                  type="button"
                  onClick={() => setReferenceFor(build.title)}
                  className="text-sm font-heading font-bold uppercase tracking-wide text-brand-secondary underline underline-offset-4 decoration-brand-outlineVariant hover:text-white transition-colors"
                >
                  Ask for a reference
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper dark={false} id="work-cta" borderTop>
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-amber mb-4 uppercase tracking-tight">
            Let's find a time for a call
          </h2>
          <p className="text-sm sm:text-base text-brand-secondary leading-relaxed mb-8">
            Tell us how the work gets done today and we will show you what the
            first two weeks could build.
          </p>
          <Button onClick={openContactForm}>Book a call</Button>
        </div>
      </SectionWrapper>

      <ReferenceRequestDialog
        open={referenceFor !== undefined}
        onOpenChange={(value) => !value && setReferenceFor(undefined)}
        example={referenceFor ?? null}
      />
    </div>
  )
}
