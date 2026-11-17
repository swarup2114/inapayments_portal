// app/careers/page.js
import React from 'react'
import CareersPage from './CareersPage'

export const metadata = {
  title: "Best Payment Solution Provider in India - Careers",
  description: "Join the top payment solution provider in India and advance your career in a fast-paced environment. Unlock your potential in the fintech sector today!",
  alternates: {
    canonical: "https://inapayments.com/careers",
  },
  openGraph: {
    title: "Best Payment Solution Provider in India - Careers",
    description: "Join the top payment solution provider in India and advance your career in a fast-paced environment. Unlock your potential in the fintech sector today!",
    url: "https://inapayments.com/careers",
    type: "website",
  },
};

const page = () => {
  return (
    <div>
      <CareersPage/>
    </div>
  )
}

export default page