import Card from './ui/Card'
import profile1 from '../assets/images/profile-30004315.jpg'
import profile2 from '../assets/images/profile-26728100.jpg'
import profile3 from '../assets/images/profile-30004312.jpg'
import profile4 from '../assets/images/profile-29995646.jpg'
import profile5 from '../assets/images/profile-35503892.jpg'
import profile6 from '../assets/images/profile-30004320.jpg'

const guestBook=[
 {name:'Alex Morgan',role:'Founder',company:'Northline Studio',photo:profile1,quote:'The best part was talking with people who understood the challenges of building something from scratch.'},
 {name:'Maya Chen',role:'Operations Lead',company:'Brightfield Labs',photo:profile2,quote:'I came for fresh ideas and left with practical perspectives I could take back to my team.'},
 {name:'Daniel Reed',role:'Co-founder',company:'Everform Ventures',photo:profile3,quote:'It made the idea of starting a business feel much more achievable. Every conversation opened up another possibility.'},
 {name:'Sofia Martinez',role:'Product Designer',company:'Forma Works',photo:profile4,quote:'Meeting people outside my usual circle was a reminder that great ideas often happen when different worlds meet.'},
 {name:'James Carter',role:'Managing Director',company:'Westbridge Creative',photo:profile5,quote:'There is something powerful about sharing honest experiences with people who are navigating similar decisions.'},
 {name:'Nina Brooks',role:'Creative Director',company:'Kindred Collective',photo:profile6,quote:'A room full of curious people is exactly where unexpected collaborations and new ideas can begin.'}
]

export default function Testimonials({motion}: {motion:boolean}) {
 return <section id="testimonials" aria-labelledby="testimonials-title" data-motion={motion} className="relative overflow-hidden bg-[#FFFFFF] py-20 text-[#292420] sm:py-24 lg:py-[120px]">
   <div className="mx-auto max-w-[1600px] px-5 text-center sm:px-10">
    <h2 id="testimonials-title" className="font-display text-[clamp(2.8rem,4.65vw,4.5rem)] font-medium leading-[1.02] tracking-[-.04em]">What attendees say<br className="hidden sm:block"/> about the meetup</h2>
    <p className="mx-auto mt-6 max-w-[600px] text-[18px] leading-relaxed text-[#292420]/70">Demo testimonials with fictional names and companies, illustrated using stock portraits.</p>
   </div>
   <div className="testimonial-window mx-auto mt-12 max-w-[1600px] lg:mt-[72px]" tabIndex={0} aria-label="Attendee testimonial examples. Hover or focus to pause. On touch devices, swipe to browse all examples.">
    <div className="testimonial-track flex w-max">
     {[0,1].map(copy=><div key={copy} className="testimonial-group flex shrink-0 gap-6 pr-6" aria-hidden={copy===1?true:undefined}>
      {guestBook.map(note=><Card key={note.role} className="testimonial-card group flex min-h-[300px] w-[min(85vw,436px)] shrink-0 flex-col rounded-[20px] border border-[#292420]/15 bg-[#FFFFFF] p-7 text-[#292420] transition-colors duration-300 hover:border-[#292420] hover:bg-[#292420] hover:text-[#FFFFFF] sm:p-8 lg:w-[clamp(370px,32.3vw,480px)]">
       <div className="flex items-center justify-between">
        <span aria-hidden="true" className="font-display h-8 text-[54px] leading-[.85] text-[#B6B9F2]">“</span>
        <span aria-label="Unrated example" className="text-[18px] leading-none tracking-[.12em] text-[#292420]/40 transition-colors group-hover:text-[#B6B9F2]">☆☆☆☆☆</span>
       </div>
       <blockquote className="mt-5 flex-1 text-[17px] leading-[1.65]">{note.quote}</blockquote>
       <div className="mt-6 flex items-center gap-4 border-t border-[#292420]/10 pt-5 transition-colors group-hover:border-[#F5F1EB]/20">
        <img src={note.photo} alt={"Illustrative stock portrait for "+note.name} className="size-[54px] shrink-0 rounded-full object-cover object-[center_28%]" />
        <div className="min-w-0">
         <p className="text-[17px] font-medium leading-snug">{note.name}</p>
         <p className="mt-1 text-[15px] leading-snug text-[#292420]/65 transition-colors group-hover:text-[#F5F1EB]/75">{note.role} · {note.company}</p>
        </div>
       </div>
      </Card>)}
     </div>)}
    </div>
   </div>
  </section>
}
