import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "BUCB – Burundi Career Bridge",
    url: "https://bucb.bi/",
    imgPath: "/images/project-bucb.jpg",
    bg: "bg-[#E6F0FF]",
    contribution: "Website redesign and admin dashboard built from scratch.",
  },
  {
    title: "DITCO Holding",
    url: "https://ditco-invest.bi/",
    imgPath: "/images/project-ditco.jpg",
    bg: "bg-[#FFEFDB]",
    contribution: "Website maintenance and deployment.",
  },
  {
    title: "Prologistik",
    url: "https://prologistik.vercel.app/",
    imgPath: "/images/project-prolog.jpg",
    bg: "bg-[#DCE6F2]",
    contribution: "Initial development of the logistics company website.",
  },
];

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const projectRefs = useRef([]);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, ...projectRefs.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <a
                href="https://palm-access.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/palm-access-hero.jpg"
                  alt="Palm Access HRMS & Recruitment Platform homepage"
                  width="1600"
                  height="1081"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
            <div className="text-content">
              <h2>Palm Access – HRMS & Recruitment Platform</h2>
              <p className="text-white-50 md:text-xl">
                A digital platform designed to modernize recruitment and human
                resource management, bringing together talent management,
                recruitment, and job opportunities in one integrated ecosystem.
              </p>
              <p className="text-white-50 md:text-xl">
                As Engineering Manager, my contributions include application
                architecture, frontend and backend development, database
                integration, API development, authentication, payment
                integrations, performance optimization, and platform
                functionality.
              </p>
              <a
                href="https://palm-access.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-white md:text-xl hover:underline"
              >
                Visit palm-access.com ↗
              </a>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="project"
                ref={(el) => (projectRefs.current[index] = el)}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className={`image-wrapper ${project.bg}`}>
                    <img
                      src={project.imgPath}
                      alt={`${project.title} website`}
                      width="1400"
                      height="884"
                      loading="lazy" decoding="async"
                    />
                  </div>
                  <h2>{project.title}</h2>
                </a>
                <p className="text-white-50 md:text-lg mt-2">
                  {project.contribution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
