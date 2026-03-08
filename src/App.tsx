/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { PageWrapper } from "@/src/components/layout/PageWrapper"
import { Home } from "@/src/pages/Home"
import { Portfolio } from "@/src/pages/Portfolio"
import { Studio } from "@/src/pages/Studio"
import { Resources } from "@/src/pages/Resources"
import { Contact } from "@/src/pages/Contact"

export default function App() {
  return (
    <Router>
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageWrapper>
    </Router>
  )
}

