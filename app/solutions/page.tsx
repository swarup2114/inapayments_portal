// app/solutions/page.js
import React from 'react'
import SolutionMainPage from './SolutionMainPage'

export const metadata = {
  title: "POS, SoftPOS and Gateway Solutions - ina Payments",
  description: "ina Payments offers full payment solutions like POS, SoftPOS, gateway, transit integration, MPOS systems, TMS, and MMS to empower digital transactions.",
  alternates: {
    canonical: "https://inapayments.com/solutions",
  },
  openGraph: {
    title: "POS, SoftPOS and Gateway Solutions - ina Payments",
    description: "ina Payments offers full payment solutions like POS, SoftPOS, gateway, transit integration, MPOS systems, TMS, and MMS to empower digital transactions.",
    url: "https://inapayments.com/solutions",
    type: "website",
  },
};

const SolutionPage = () => {
  return (
    <div>
      <SolutionMainPage/>
    </div>
  )
}

export default SolutionPage