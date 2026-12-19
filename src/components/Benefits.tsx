import type { CSSProperties, RefObject } from 'react'
import Card from './ui/Card'
import networkPhoto from '../assets/images/why-network.jpg'
import insightPhoto from '../assets/images/why-insights.jpg'
import collaborationPhoto from '../assets/images/why-collaboration.jpg'
import perspectivePhoto from '../assets/images/why-perspective.jpg'

const benefits=[
 {title:'Build Meaningful Connections',short:'Build your network',description:'Meet founders and ambitious builders who share your curiosity, challenges and drive.',points:['Connect with like-minded entrepreneurs.','Start conversations that can grow beyond the meetup.'],photo:networkPhoto,alt:'Professionals talking during a conference'},
 {title:'Learn From Real Experiences',short:'Exchange knowledge',description:'Discover practical insights through honest conversations with people building their own businesses.',points:['Hear lessons from different founder journeys.','Share experiences and test new ideas.'],photo:insightPhoto,alt:'Conference participant sharing her perspective with the audience'},
 {title:'Discover New Opportunities',short:'Find collaborations',description:'Explore potential partnerships, projects and ways to create something valuable together.',points:['Meet people with complementary skills.','Find opportunities for future collaboration.'],photo:collaborationPhoto,alt:'Team members discussing new business ideas'},
 {title:'Gain Fresh Perspectives',short:'Broaden your thinking',description:'Step outside your everyday routine and gain new ways of looking at the challenges ahead.',points:['Challenge assumptions through open dialogue.','Leave with fresh energy and practical ideas.'],photo:perspectivePhoto,alt:'Entrepreneurs exchanging ideas during a networking break'}
]

export default function Benefits({why,wave,benefitCards,activeBenefit,motion}: {why:RefObject<HTMLElement|null>;wave:RefObject<HTMLDivElement|null>;benefitCards:RefObject<(HTMLElement|null)[]>;activeBenefit:number;motion:boolean}) {
 return <section ref={why} id="why-attend" aria-labelledby="why-title" className="why-section relative z-20 bg-[#F5F1EB] text-[#292420]">
   <div ref={wave} className="section-wave pointer-events-none absolute inset-x-0 bottom-full bg-[#F5F1EB]" aria-hidden="true"/>
   <div data-motion={motion} className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-24 lg:px-4 lg:py-[120px]">
    <div className="grid gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,61fr)] lg:gap-[60px]">
     <div aria-hidden="true" className="hidden lg:block"/>
     <h2 id="why-title" className="benefit-reveal font-display text-[clamp(2.8rem,4.55vw,4.4rem)] font-medium leading-[1.02] tracking-[-.04em]">
      {[['Why','Attend'],['the','Meetup?']].map((line,row)=><span key={row} className="block">{line.map((word,index)=><span key={word} className="benefit-word inline-block" style={{'--word-delay':(row*2+index)*110+'ms'} as CSSProperties}>{word}{index===0?'\u00A0':''}</span>)}</span>)}
     </h2>
    </div>
    <div className="mt-10 grid items-start gap-8 lg:mt-[60px] lg:grid-cols-[minmax(0,35fr)_minmax(0,61fr)] lg:gap-[60px]">
     <nav aria-label="Meetup benefits" className="benefit-reveal benefit-nav z-10 grid self-start bg-[#F5F1EB] lg:sticky lg:top-[60px]">
      {benefits.map((benefit,index)=><a key={benefit.short} href={'#benefit-'+index} aria-current={activeBenefit===index?'location':undefined} className={'group relative flex min-h-[56px] items-center border-b py-4 text-[16px] font-medium leading-snug transition-all duration-300 '+(activeBenefit===index?'border-[#292420] pl-[18px]':'border-[#292420]/20 pl-0 hover:pl-[18px]')}><span aria-hidden="true" className={'absolute left-0 size-[6px] bg-[#292420] transition-opacity '+(activeBenefit===index?'opacity-100':'opacity-0 group-hover:opacity-60')}/>{benefit.title}</a>)}
     </nav>
     <div className="grid gap-10">
      {benefits.map((benefit,index)=><Card id={'benefit-'+index} key={benefit.title} ref={el=>{benefitCards.current[index]=el}} className="benefit-reveal benefit-panel grid scroll-mt-[60px] gap-4 sm:grid-cols-[45fr_55fr] lg:min-h-[clamp(440px,41vw,620px)]">
       <div className="relative min-h-[280px] overflow-hidden rounded-[20px] sm:min-h-[400px]">
        <img src={benefit.photo} alt={benefit.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
       </div>
       <div className="flex min-h-[320px] flex-col justify-between rounded-[20px] bg-[#E6DED3] p-6 sm:p-7 lg:p-8">
        <div>
         <span className="block text-[16px] font-medium tabular-nums">{String(index+1).padStart(2,'0')}</span>
         <h3 className="mt-7 font-display text-[clamp(1.65rem,2.15vw,2.35rem)] font-medium leading-[1.12] tracking-[-.035em]">{benefit.title}</h3>
         <p className="mt-4 text-[16px] leading-relaxed">{benefit.description}</p>
        </div>
        <ul className="mt-10 grid gap-4">
         {benefit.points.map(point=><li key={point} className="flex items-center gap-4 text-[15px] leading-relaxed"><span aria-hidden="true" className="shrink-0 text-[22px] font-normal leading-none">+</span><span>{point}</span></li>)}
        </ul>
       </div>
      </Card>)}
     </div>
    </div>
   </div>
  </section>
}
