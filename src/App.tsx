import { Route, Routes } from 'react-router'
import SiteLayout from '@/layouts/SiteLayout'
import CaseStudy from '@/routes/CaseStudy'
import Home from '@/routes/Home'
import NotFound from '@/routes/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
