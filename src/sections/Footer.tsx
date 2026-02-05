import { socialImgs } from "../constants"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center items-center">
          <a href="/">
            Visit my blog
          </a>
        </div>
        <div className="socials">
          {socialImgs.map((img) => (
            <a className="icon" target="_blank" href={img.url} key={img.imgPath}>
              <img src={img.imgPath} />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center  text-sm md:text-end">
            © {new Date().getFullYear()} Adomako. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer