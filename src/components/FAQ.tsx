import Accordion from './ui/Accordion'

const faqs = [
 {q:'Who is the meetup for?',a:'Convene is for aspiring entrepreneurs, startup founders and business professionals who want to meet curious, ambitious people.'},
 {q:'Do I need to have a business already?',a:'No. You can join whether you are exploring an idea, launching your first venture or growing an existing business.'},
 {q:'What happens at the meetup?',a:'Expect open networking, founder conversations and collaborative discussions designed to encourage genuine connections.'},
 {q:'Can I come on my own?',a:'Absolutely. The meetup is designed to make it easy to meet new people, even if you arrive by yourself.'},
 {q:'When and where will the meetup take place?',a:'The event date, venue and timing will be shared once the arrangements are confirmed.'},
 {q:'How do I register?',a:'Registration will open after the event details are confirmed. Visit the registration section for the latest information.'},
]

export default function FAQ() {
 return <section id="faq" aria-labelledby="faq-title" className="bg-[#292420] px-5 py-20 text-[#F5F1EB] sm:px-10 lg:px-[5.5vw] lg:py-[120px]">
   <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[30%_60%] lg:justify-between">
    <div className="closing-reveal flex flex-col items-start">
     <h2 id="faq-title" className="font-display text-[clamp(2.6rem,3.45vw,4rem)] font-medium leading-[1.08] tracking-[-.035em]">Your questions.<br/><span className="text-[#B6B9F2]">Answered.</span></h2>
     <p className="mt-3 max-w-[390px] text-base leading-[1.5] text-[#F5F1EB]/80">Not sure what to expect? These answers can help you feel confident before joining the meetup.</p>
     <div className="mt-9 w-full max-w-[390px] border-t border-[#F5F1EB]/20 pt-8">
      <h3 className="text-base font-medium">Still have questions?</h3>
      <p className="mt-2 max-w-[310px] text-base leading-[1.5] text-[#F5F1EB]/80">Explore the registration details for the latest information about our next event.</p>
      <a href="#registration" className="meetup-button mt-4">Registration details</a>
     </div>
    </div>
    <Accordion items={faqs}/>
   </div>
  </section>
}
