import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>Terms & Conditions</p>
        </div>
        <div className="socials">
          {socialImgs.map((img) => (
            <a
              className="icon"
              target="_blank"
              rel="noopener noreferrer"
              href={img.url}
              key={img.url}
              aria-label={`Merveu Bit on ${img.label}`}
            >
              <img src={img.imgPath} alt="" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end md:pr-20">
            © {new Date().getFullYear()} Merveu Bit | Full-Stack Developer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
