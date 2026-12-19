import type { CSSProperties, RefObject } from 'react'
import heroPhoto from '../assets/images/hero.webp'
import networkingVideo from '../assets/videos/meetup-networking.mp4'
import networkingPoster from '../assets/images/meetup-networking.jpg'
import Navbar from './Navbar'

export default function Hero({section,video,scene,join,motion}: {section:RefObject<HTMLElement|null>;video:RefObject<HTMLVideoElement|null>;scene:RefObject<HTMLDivElement|null>;join:()=>void;motion:boolean}) {
 return <section ref={section} className="hero-track relative h-[255svh]" data-motion={motion}>
   <div id="experience" className="absolute top-[145svh] h-px w-px" aria-hidden="true"/>
   <div className="sticky top-0 flex h-[100svh] min-h-[460px] flex-col overflow-hidden">
    <Navbar join={join}/>
    <div className="relative isolate flex-1 overflow-hidden">
     <div className="hero-photo absolute inset-0">
      <img src={heroPhoto} alt="Illustrative scene of entrepreneurs having conversations at a contemporary networking event" className="h-full w-full object-cover object-[center_47%] max-sm:object-[54%_45%]" fetchPriority="high"/>
     </div>
     <div aria-hidden="true" className="absolute inset-0 bg-[#292420]/25"/>
     <div aria-hidden="true" className="grid-v absolute inset-y-0 left-[32%] w-px bg-[#F5F1EB]/50 max-sm:hidden"/>
     <div aria-hidden="true" className="grid-v grid-v-second absolute inset-y-0 left-[68%] w-px bg-[#F5F1EB]/50 max-sm:hidden"/>
     <div aria-hidden="true" className="grid-h absolute inset-x-0 top-[47%] h-px bg-[#F5F1EB]/50"/>
     <div aria-hidden="true" className="curtain curtain-one absolute inset-y-0 left-0 w-[32%] bg-[#292420]"/>
     <div aria-hidden="true" className="curtain curtain-two absolute inset-y-0 left-[32%] w-[36%] bg-[#292420]"/>
     <div aria-hidden="true" className="curtain curtain-three absolute inset-y-0 left-[68%] right-0 bg-[#292420]"/>
     <div className="hero-copy absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[1600px] px-5 pb-7 sm:px-10 sm:pb-10 lg:px-14 lg:pb-12">
      <h1 className="font-display text-[clamp(3rem,6.25vw,6.9rem)] font-medium leading-[.92] tracking-[-.045em] max-sm:text-[clamp(2.7rem,10.8vw,4.2rem)]">
       <span className="block overflow-hidden pb-[.09em]"><span className="line-reveal block">Great Minds.</span></span>
       <span className="block overflow-hidden pb-[.09em]"><span className="line-reveal second block">Greater</span></span>
       <span className="block overflow-hidden pb-[.09em]"><span className="line-reveal third block">Connections.</span></span>
      </h1>

     </div>
     <div ref={scene} className="idea-scene absolute inset-0 z-[25] overflow-hidden bg-[#292420]">
      <video ref={video} src={networkingVideo} poster={networkingPoster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="idea-image absolute inset-0 h-full w-full object-cover object-center"/>
      <div className="absolute inset-0 bg-[#292420]/40"/>
      <div className="idea-layout absolute inset-0 flex items-center justify-center px-6">
       <h2 className="idea-heading font-display font-bold uppercase leading-[.86] tracking-[-.012em] text-[#FFFFFF] text-center">
        <span className="block idea-line idea-line-one">Ideas</span>
        <span className="block idea-line idea-line-two">Meet</span>
        <span className="block idea-line idea-line-three">Action</span>
       </h2>
      </div>
     </div>
     <div aria-hidden="true" className="tile-wipe pointer-events-none absolute inset-0 z-30 grid grid-cols-[32fr_36fr_32fr] grid-rows-[47fr_53fr]">
      {['#E6DED3','#292420','#B6B9F2','#B6B9F2','#F5F1EB','#E6DED3'].map((color,i)=><div key={i} className="wipe-tile relative overflow-hidden" style={{'--tile':color,'--delay':[.10,0,.19,.23,.14,.04][i],transformOrigin:i%2===0?'top':'bottom'} as CSSProperties}/>)}
     </div>
    </div>
   </div>
  </section>
}
