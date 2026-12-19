import { useEffect, useRef } from 'react'
import Button from './ui/Button'
import networkingVideo from '../assets/videos/meetup-networking.mp4'
import networkingPoster from '../assets/images/meetup-networking.jpg'

export default function CTA({join,motion}: {join:()=>void;motion:boolean}) {
 const registrationVideo=useRef<HTMLVideoElement>(null)
 useEffect(()=>{
  const film=registrationVideo.current
  if(!film)return
  if(!motion){film.pause();return}
  if(!('IntersectionObserver' in window)){void film.play().catch(()=>{});return}
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting)void film.play().catch(()=>{})
   else film.pause()
  },{threshold:.05})
  observer.observe(film)
  return()=>{observer.disconnect();film.pause()}
 },[motion])
 return <section id="registration" aria-labelledby="registration-title" className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden bg-[#292420] px-5 py-20 text-center text-[#FFFFFF] sm:min-h-[570px] lg:py-[120px]">
   <video ref={registrationVideo} src={networkingVideo} poster={networkingPoster} autoPlay={motion} muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
   <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#292420]/75"/>
   <div className="closing-reveal mx-auto max-w-[650px]">
    <h2 id="registration-title" className="font-display text-[clamp(2.6rem,3.5vw,4rem)] font-medium leading-[1.09] tracking-[-.035em]">Your next connection<br/> <span className="text-[#B6B9F2]">starts here.</span></h2>
    <p className="mx-auto mt-3 max-w-[445px] text-base leading-[1.55] text-[#F5F1EB]">Make space for new ideas, meaningful conversations and people who inspire you to build something greater.</p>
    <Button onClick={join} className="meetup-button mt-8">Join the Meetup</Button>
    <p className="mt-4 text-[14px] text-[#F5F1EB]/80">Registration opens when event details are confirmed.</p>
   </div>
  </section>
}
