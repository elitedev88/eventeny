import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { ToastProvider, Spinner } from '@/components/shared'

const VendorManagement = lazy(() =>
  import('@/pages/VendorManagement').then((m) => ({ default: m.VendorManagement }))
)
const ComparePage = lazy(() =>
  import('@/pages/ComparePage/ComparePage').then((m) => ({ default: m.ComparePage }))
)
const ApplicantProfile = lazy(() =>
  import('@/components/VendorManagement/ApplicantProfile').then((m) => ({
    default: m.ApplicantProfile,
  }))
)

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <Spinner size="lg" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Navigate to="/vendors" replace />} />
              <Route path="vendors" element={<VendorManagement />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="applicant/:id" element={<ApplicantProfile />} />
            </Route>
          </Routes>
        </Suspense>
      </ToastProvider>
    </BrowserRouter>
  )
}
