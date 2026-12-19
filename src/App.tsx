import { useRef } from 'react'
import useMeetupMotion from './hooks/useMeetupMotion'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Features from './components/Features'
import WhoShouldAttend from './components/WhoShouldAttend'
import Testimonials from './components/Testimonials'
import ClosingSections from './components/ClosingSections'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Modal from './components/ui/Modal'

export default function App() {
 const {section,video,why,wave,scene,benefitCards,experienceCards,audienceSection,audienceVideo,activeBenefit,motion}=useMeetupMotion()
 const dialog=useRef<HTMLDialogElement>(null)
 const join=()=>dialog.current?.showModal()
 return <main id="home" className="bg-[#292420] text-[#F5F1EB]">
  <Hero section={section} video={video} scene={scene} join={join} motion={motion}/>
  <Benefits why={why} wave={wave} benefitCards={benefitCards} activeBenefit={activeBenefit} motion={motion}/>
  <Features experienceCards={experienceCards} join={join} motion={motion}/>
  <WhoShouldAttend audienceSection={audienceSection} audienceVideo={audienceVideo} join={join} motion={motion}/>
  <Testimonials motion={motion}/>
  <ClosingSections motion={motion}>
   <FAQ/>
   <CTA join={join} motion={motion}/>
   <Footer/>
  </ClosingSections>
  <Modal dialog={dialog}/>
 </main>
}
