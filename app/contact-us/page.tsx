import React from 'react'
import ContactForm from './ContactPage'

export const metadata = {
  title: "Best Payment Service Provider in India - ina Payments",
  description: "Choose ina Payments for reliable payment solutions in India. Simplify your transactions and ensure security with the best payment service provider available.",
  alternates: {
    canonical: "https://inapayments.com/contact-us",
  },
  openGraph: {
  title: "Best Payment Service Provider in India - ina Payments",
  description: "Choose ina Payments for reliable payment solutions in India. Simplify your transactions and ensure security with the best payment service provider available.",
    url: "https://inapayments.com/contact-us",
    type: "website",
  },
}


const page = () => {
  return (
    <div>
      <ContactForm/>
    </div>
  )
}

export default page
