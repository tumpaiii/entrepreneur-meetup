import { useState } from 'react'
import Button from './ui/Button'
import Input from './ui/Input'

export default function Footer() {
 const [email,setEmail]=useState('')
 const [emailStatus,setEmailStatus]=useState('')
 return <footer className="convene-footer relative isolate overflow-hidden bg-[#292420] px-5 pb-5 pt-20 text-[#F5F1EB] sm:px-10 lg:px-[4.5vw] lg:pt-[100px]">
   <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true"><span className="footer-outline footer-outline-one"/><span className="footer-outline footer-outline-two"/></div>
   <div className="mx-auto max-w-[1600px]">
    <div className="closing-reveal grid gap-12 md:grid-cols-[40%_48%] md:justify-between">
     <div className="lg:pl-[2.2vw]">
      <a href="#home" aria-label="Convene home" className="inline-flex items-center gap-3"><span aria-hidden="true" className="convene-mark footer-mark"><span/><span/></span><span className="font-display text-[28px] font-medium leading-none tracking-[-.04em]">convene</span></a>
      <p className="mt-5 max-w-[325px] text-base leading-[1.5] text-[#F5F1EB]/85">A meeting place for ambitious people, meaningful conversations and ideas that move you forward.</p>
      <form className="mt-16 max-w-[325px] lg:mt-[100px]" onSubmit={e=>{e.preventDefault();try{localStorage.setItem('convene-update-interest',email);setEmailStatus('Saved on this device only. No email subscription has been submitted.')}catch{setEmailStatus('Could not save on this device. No email has been sent.')}}}>
       <label htmlFor="footer-email" className="block text-[13px] font-medium uppercase tracking-[.03em]">Get meetup updates</label>
       <div className="mt-3 flex items-center rounded-lg bg-[#F5F1EB] p-1 text-[#292420]">
        <Input id="footer-email" className="min-w-0 flex-1 px-3 py-3 text-[14px] outline-none placeholder:text-[#292420]/60" type="email" required autoComplete="email" placeholder="Enter your email" value={email} onChange={e=>{setEmail(e.target.value);setEmailStatus('')}} aria-describedby="footer-email-note"/>
        <Button type="submit" className="meetup-button min-h-[40px] px-3 py-2 text-[14px]">Save</Button>
       </div>
       <p id="footer-email-note" className="mt-2 text-[12px] leading-relaxed text-[#F5F1EB]/70" role="status">{emailStatus||'Preview only: saves on this device, not a live subscription.'}</p>
      </form>
     </div>
     <div className="grid grid-cols-2 items-start gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-7">
      <nav aria-label="Explore Convene" className="flex flex-col items-start gap-3 text-base"><h3 className="mb-1 text-[13px] font-medium uppercase tracking-[.03em] text-[#F5F1EB]/70">Explore</h3>
       <a href="#home">Home</a><a href="#experience">Experience</a><a href="#why-attend">Why attend</a>
      </nav>
      <nav aria-label="Event details" className="flex flex-col items-start gap-3 text-base"><h3 className="mb-1 text-[13px] font-medium uppercase tracking-[.03em] text-[#F5F1EB]/70">Meetup</h3>
       <a href="#what-to-expect">What to expect</a><a href="#who-should-attend">Who should attend</a><a href="#testimonials">Testimonials</a>
      </nav>
      <nav aria-label="Information" className="flex flex-col items-start gap-3 text-base"><h3 className="mb-1 text-[13px] font-medium uppercase tracking-[.03em] text-[#F5F1EB]/70">Information</h3>
       <a href="#faq">FAQ</a><a href="#registration">Registration</a><a href="#home">Back to top</a>
      </nav>
     </div>
    </div>
    <div aria-hidden="true" className="closing-reveal footer-brand-row mt-16 flex items-center gap-[3%] select-none sm:mt-24 lg:mt-[120px]"><span className="footer-giant-mark"><span/><span/></span><div className="footer-wordmark font-display font-medium leading-[.85] tracking-[-.035em] text-[#F5F1EB]">convene</div></div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#F5F1EB]/85"><p>© 2026 Convene. All rights reserved.</p><div className="flex gap-4"><a href="#faq">FAQ</a><span aria-hidden="true">|</span><a href="#registration">Registration</a></div></div>
   </div>
  </footer>
}
