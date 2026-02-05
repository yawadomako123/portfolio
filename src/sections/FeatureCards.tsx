import { abilities } from "../constants"

const FeatureCards = () => {
  return (
    <div className="w-full padding-x-lg">
     <div className="mx-auto grid gap-5 grid-cols-1 md:grid-cols-3">
    {
        abilities.map(({imgPath,title,desc}:{imgPath:string,title:string,desc:string})=>(
            <div key={title} className="card-border col-span-1 rounded-xl p-8 flex flex-col gap-4">
                <div className="size-14 flex items-center justify-center rounded-full">
                  <img src={imgPath} alt={title}/>
                </div>
                <h3 className="text-white text-2xl font-semibold mt-2">
                    {title}
                </h3>
                <p className='text-white-50 text-lg'>{desc}</p>
            </div>
        ))
    }
     </div>
    </div>
  )
}

export default FeatureCards