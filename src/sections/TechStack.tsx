import { useGSAP } from "@gsap/react"
import TitleHeader from "../components/TitleHeader"
import {  techStackImgs, tools } from "../constants"
import {gsap} from "gsap"


const TechStack = () => {
    useGSAP(()=>{
        gsap.fromTo('.tech-card',{y: 50,opacity:0},{
            y:0,
            opacity:1,
            duration:1,
            ease:'power2.inOut',
            stagger:0.2,
            scrollTrigger:{
                trigger:'#skills',
                start: 'top center'
            }
        })
        gsap.utils.toArray('#skillset').map((tool:any,index)=>{
            gsap.fromTo(tool,{opacity:0},{opacity:1,duration:1,ease:'power2.inOut',stagger:0.2, scrollTrigger:{
                    trigger:tool,
                    start: 'top center'
                }},
               
            )
    })
    })
  return (
    <section id="skills" className="flex-center section-padding">
        <div className="w-full h-full md:px-10 px-5">
            <TitleHeader sub="🤝 The Skills I bring to the Table" title="My preferred Tech Stack"/>
            <div className="tech-grid">
             {techStackImgs.map((icon)=>(
                <div className="card-border tech-card overflow-hidden group md:rounded-full rounded-lg" key={icon.name}>
              
                 <div className="tech-card-content">
                       <div className="tech-card-animated-bg"/>
                    <div className="tech-icon-wrapper">
                     
                    {/*<Canvas>
                    { <TechIcon  model={icon}/>}
                    </Canvas>*/}
                    <img src={icon.imgPath}/>
                     <div className="padding-x w-full">
                    <p>{icon.name}</p> 
                     </div>
                    </div>
                 </div>
                </div>
             ))}
            </div>
            <div className="tech-stack-skills">
            <div id="skillset" className="md:columns-5 break-inside-avoid-column gap-5 columns-3">
                {tools.map((tool)=>(
                    <div className=" mt-5 padding-10">
                        
                            <h1 className="md:text-2xl text-xl font-bold bg-gradient-to-r from-black-100 to-white-50 via-slate-50  bg-clip-text text-transparent">{tool}</h1>
                            
                    </div>
                ))}
            </div>
            </div>
        </div>
    </section>
  )
}

export default TechStack