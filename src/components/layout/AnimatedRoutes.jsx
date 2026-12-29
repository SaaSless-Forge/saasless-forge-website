import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageLayout from './PageLayout'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const OurWork = lazy(() => import('@/pages/OurWork'))
const ScorecardPlaceholder = lazy(() => import('@/pages/ScorecardPlaceholder'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const Security = lazy(() => import('@/pages/Security'))
const SmsSignup = lazy(() => import('@/pages/SmsSignup'))
const SprintOfferPage = lazy(() => import('@/pages/SprintOfferPage'))
const SprintIntakePage = lazy(() => import('@/pages/SprintIntakePage'))
const SprintPage = lazy(() => import('@/pages/SprintPage'))
const SprintGrowthPage = lazy(() => import('@/pages/SprintGrowthPage'))
const SprintSuccessPage = lazy(() => import('@/pages/SprintSuccessPage'))

const pages = [
  ['/', Home],
  ['/about', About],
  ['/work', OurWork],
  ['/scorecard', ScorecardPlaceholder],
  ['/privacy', Privacy],
  ['/terms', Terms],
  ['/security', Security],
  ['/sms-signup', SmsSignup],
  ['/sprint', SprintPage],
  ['/sprint-growth', SprintGrowthPage],
  ['/sprint-success', SprintSuccessPage],
  ['/sprint-offer', SprintOfferPage],
  ['/sprint-intake', SprintIntakePage],
]

export default function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          {pages.map(([path, Page]) => (
            <Route
              key={path}
              path={path}
              element={
                <PageLayout>
                  <Page />
                </PageLayout>
              }
            />
          ))}
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}
