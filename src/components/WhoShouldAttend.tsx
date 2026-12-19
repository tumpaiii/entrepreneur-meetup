import type { CSSProperties, RefObject } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import audienceFilm from '../assets/videos/audience-networking.mp4'
import audiencePoster from '../assets/images/audience-networking.jpg'

const audienceGroups=[
 {title:'Aspiring Entrepreneurs',desc:'Connect with people who can challenge your ideas, share their journeys and help you take the next step.'},
 {title:'Startup Founders',desc:'Exchange honest experiences, discover new perspectives and meet potential collaborators for your next stage.'},
 {title:'Business Professionals',desc:'Expand your circle beyond the workplace and discover opportunities through meaningful conversations.'}
]

export default function WhoShouldAttend({audienceSection,audienceVideo,join,motion}: {audienceSection:RefObject<HTMLElement|null>;audienceVideo:RefObject<HTMLVideoElement|null>;join:()=>void;motion:boolean}) {
 return <section ref={audienceSection} id="who-should-attend" aria-labelledby="audience-title" data-motion={motion} className="audience-track relative z-20 bg-[#292420] text-[#FFFFFF]">
   <div className="audience-stage relative isolate overflow-hidden px-5 py-16 sm:px-10 md:py-20">
    <video ref={audienceVideo} className="audience-film absolute inset-0 -z-20 h-full w-full object-cover object-center" src={audienceFilm} poster={audiencePoster} aria-hidden="true" autoPlay muted loop playsInline preload="metadata" tabIndex={-1}/>
    <div className="absolute inset-0 -z-10 bg-[#292420]/65" aria-hidden="true"/>
    <div className="audience-inner relative mx-auto w-full max-w-[1600px]">
     <div aria-hidden="true" className="audience-guide pointer-events-none absolute inset-x-0 hidden lg:block">
      {[0,1,2,3].map(i=><span key={i} className="absolute inset-y-0 w-px bg-[#FFFFFF]/25" style={{left:(i*100/3)+'%'}}/>)}
     </div>
     <div className="audience-intro relative z-10 w-full max-w-[928px]">
      <h2 id="audience-title" className="font-display text-[clamp(2rem,2.7vw,3.5rem)] font-medium leading-[1.18] tracking-[-.025em]">For ambitious minds. At every stage.</h2>
      <p className="mt-4 max-w-[740px] text-[clamp(1rem,1.3vw,1.25rem)] leading-relaxed text-[#F5F1EB]">Whether you are exploring entrepreneurship or building your next venture, there is a place for you here.</p>
     </div>
     <div className="audience-grid relative mt-10 grid w-full gap-4">
      {audienceGroups.map((group,index)=><Card key={group.title} className="audience-card flex flex-col items-start justify-start rounded-[20px] bg-[#FFFFFF]/10 px-6 py-7 text-[#FFFFFF] lg:p-8" style={{'--card-reveal':'var(--audience-card-'+index+',1)','--card-row':3-index,'--card-col':index+1} as CSSProperties}>
       <h3 className="font-display text-[clamp(1.35rem,1.8vw,1.75rem)] font-medium leading-[1.2] text-[#B6B9F2]">{group.title}</h3>
       <p className="mt-4 text-[16px] leading-[1.35]">{group.desc}</p>
      </Card>)}
     </div>
     <div className="audience-cta relative mt-8 flex justify-center lg:justify-end">
      <Button onClick={join} className="meetup-button">Join the Meetup</Button>
     </div>
    </div>
   </div>
  </section>
}
