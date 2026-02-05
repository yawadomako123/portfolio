import GlowCard from "../components/GlowCard"
import TitleHeader from "../components/TitleHeader"
import { testimonials } from "../constants"

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
     <div className="w-full h-full md:px-10 px-5">
      <TitleHeader title="What People Say About Me" sub="⭐ Client Feedback Highlights"/>    
    <div className="md:columns-3 columns-1 mt-16">
     {testimonials.map(({imgPath,name,mentions,review})=>(
        <GlowCard key={imgPath} card={{review}}>
          <div className="flex items-center gap-3">
          {/*<div>
             <img src={imgPath} alt={name}/>
           </div>*/}
           <div>
            <p className="font-bold">{name}</p>
             <p className="font-bold">{mentions}</p>
           </div>
          </div>
        </GlowCard>
     ))}   

    </div>
    </div>     
    </section>
  )
}

export default Testimonials