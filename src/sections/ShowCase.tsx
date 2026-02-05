import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react"



gsap.registerPlugin(ScrollTrigger)
const ShowCase = () => {

  useGSAP(() => {
    const projects = [project1Ref.current, project2Ref.current, project3Ref.current]
    gsap.fromTo(sectionRef.current, {
      opacity: 0
    }, { opacity: 1, duration: 1.5 })

    projects.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50, opacity: 0
        },
        {
          y: 0, opacity: 1, duration: 1, delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=100'
          }
        }
      )
    })
  }, [])
  const sectionRef = useRef<any>(null)
  const project1Ref = useRef<any>(null)
  const project2Ref = useRef<any>(null)
  const project3Ref = useRef<any>(null)
  return (
    <section id="work" ref={sectionRef} className="app-showcase" >
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={project1Ref} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/elliscouture.png" alt="Ellis Couture - Luxury Fashion" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div className="text-content">
              <h2>Ellis Couture - Luxury Fashion & Bespoke Tailoring</h2>
              <p className="text-white-50 md:text-lg">
                One of the premier e-commerce websites I've created. Ellis Couture offers luxury fashion, bespoke tailoring, and custom designs in Accra, featuring wedding gowns, kente, and evening wear with a focus on premium user experience and high-end aesthetic.
              </p>
            </div>
          </div>
          <div className="project-list-wrapper overflow-hidden">
            <div ref={project2Ref} className="project">
              <div className="image-wrapper bg-[#ffefdb]">
                <img src="/images/project2.png" alt="Portfolio Website" />
              </div>
              <h2>Portfolio Website</h2>
              <p className="text-sm text-white-50 mt-2 px-4">Designed and deployed a personal portfolio website to showcase projects, technical skills, and professional experience.</p>
            </div>
            <div ref={project3Ref} className="project">
              <div className="image-wrapper bg-[#ffefdb]">
                <img className="object-cover w-full h-full" src="/images/project3.png" alt="Mojito-cocktails" />
              </div>
              <h2>Mojito cocktails</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShowCase