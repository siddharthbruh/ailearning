import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { Header } from './components/common/Header'
import { Footer } from './components/common/Footer'
import { Loading } from './components/common/Loading'
import { AuthProvider } from './context/AuthContext'

// Lazy load pages for better performance
const Home = React.lazy(() => import('./components/pages/Home'))
const Gallery = React.lazy(() => import('./components/pages/Gallery'))
const Services = React.lazy(() => import('./components/pages/Services'))
const CustomOrder = React.lazy(() => import('./components/pages/CustomOrder'))
const Pricing = React.lazy(() => import('./components/pages/Pricing'))
const Subscription = React.lazy(() => import('./components/pages/Subscription'))
const Dashboard = React.lazy(() => import('./components/pages/Dashboard'))
const Profile = React.lazy(() => import('./components/pages/Profile'))
const Upload = React.lazy(() => import('./components/pages/Upload'))
const Checkout = React.lazy(() => import('./components/pages/Checkout'))
const OrderConfirmation = React.lazy(() => import('./components/pages/OrderConfirmation'))

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <ErrorBoundary>
          <Header />
          <main>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/services" element={<Services />} />
                <Route path="/custom" element={<CustomOrder />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/subscription" element={<Subscription />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/success" element={<OrderConfirmation />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </ErrorBoundary>
      </AuthProvider>
    </div>
  )
}

export default App