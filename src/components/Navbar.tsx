import Button from './ui/Button'

export default function Navbar({join}: {join:()=>void}) {
 return <header className="hero-nav relative z-30 grid h-[64px] shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 bg-[#F5F1EB]/65 backdrop-blur-xl backdrop-saturate-150 px-5 text-[#292420] sm:px-8 lg:px-10">
     <nav aria-label="Navigation" className="flex items-start justify-self-start gap-4 text-[13px] font-medium max-sm:hidden">
      <a href="#experience" className="transition-colors hover:text-[#292420]/65">Experience</a>
      <a href="#why-attend" className="transition-colors hover:text-[#292420]/65">Why Attend</a>
      <a href="#what-to-expect" className="hidden transition-colors hover:text-[#292420]/65 2xl:block">What to Expect</a>
      <a href="#testimonials" className="hidden transition-colors hover:text-[#292420]/65 xl:block">Testimonials</a>
     </nav>
     <a href="#home" aria-label="Convene home" className="col-start-2 flex items-center justify-center gap-2">
      <span aria-hidden="true" className="convene-mark"><span/><span/></span>
      <span className="font-display text-[20px] font-medium leading-tight tracking-[-.035em] sm:text-[22px]">convene</span>
     </a>
     <Button onClick={join} className="meetup-button meetup-button-nav col-start-3 justify-self-end shrink-0">Join the Meetup</Button>
    </header>
}
