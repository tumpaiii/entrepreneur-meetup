import type { RefObject } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import texture1 from '../assets/images/texture-172289.webp'
import texture2 from '../assets/images/texture-168447.jpg'
import texture3 from '../assets/images/texture-7599715.jpg'
import expect1 from '../assets/images/expect-6077796.jpg'
import expect2 from '../assets/images/expect-5917714.jpg'
import expect3 from '../assets/images/expect-6913193.jpg'

const experiences=[
 {title:['Networking','Sessions'],description:'Meet ambitious founders and business-minded people in an open, relaxed setting. Start genuine conversations and make connections that can grow beyond the meetup.',photo:expect1,texture:texture1,alt:'Two business professionals exchanging ideas over coffee'},
 {title:['Founder','Conversations'],description:'Hear different entrepreneurial perspectives, share real challenges and exchange practical insights with people who are building their own businesses.',photo:expect2,texture:texture2,alt:'Two entrepreneurs in conversation at a cafe'},
 {title:['Collaborative','Discussions'],description:'Explore opportunities for collaboration, challenge assumptions and discover fresh ways to turn shared ideas into meaningful action.',photo:expect3,texture:texture3,alt:'Startup team sharing their ideas around a meeting table'}
]

export default function Features({experienceCards,join,motion}: {experienceCards:RefObject<(HTMLElement|null)[]>;join:()=>void;motion:boolean}) {
 return <section id="what-to-expect" aria-labelledby="expect-title" className="relative z-20 bg-[#292420] text-[#FFFFFF]" data-motion={motion}>
   <h2 id="expect-title" className="sr-only">What to expect at the meetup</h2>
   {experiences.map((experience,index)=><Card key={experience.title[0]} ref={el=>{experienceCards.current[index]=el}} className="expect-panel relative isolate flex min-h-[650px] items-center overflow-hidden py-16 md:sticky md:top-0 md:h-[100svh] md:min-h-[540px] md:py-0" style={{zIndex:index+1}}>
    <img aria-hidden="true" src={experience.texture} alt="" className="expect-texture absolute inset-0 -z-20 h-full w-full object-cover"/>
    <div aria-hidden="true" className={'absolute inset-0 -z-10 '+(index===0?'bg-[#292420]/55':index===1?'bg-[#292420]/65':'bg-[#292420]/60')}/>
    <div className="expect-content mx-auto grid w-full max-w-[1600px] items-start gap-7 px-5 sm:px-8 md:grid-cols-[1fr_1fr_1fr] md:gap-8 lg:px-10 xl:gap-[clamp(30px,5vw,96px)]">
     <h3 className="font-display text-[clamp(2.4rem,3.7vw,4.8rem)] font-medium uppercase leading-[1.14] tracking-[-.035em]">{experience.title.map((line,i)=><span className="expect-line block overflow-hidden" key={line}><span className={i===0?"expect-line-a block":"expect-line-b block"}>{line}</span></span>)}</h3>
     <div className="expect-photo relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[20px] md:max-w-none">
      <img src={experience.photo} alt={experience.alt} className="absolute inset-0 h-full w-full object-cover" />
     </div>
     <div className="expect-copy flex max-w-[350px] flex-col items-start md:justify-self-end">
      <p className="text-[clamp(1rem,1.15vw,1.35rem)] leading-[1.5]">{experience.description}</p>
      <Button onClick={join} className="meetup-button mt-8 md:mt-14">Join the Meetup</Button>
     </div>
    </div>
   </Card>)}
  </section>
}
