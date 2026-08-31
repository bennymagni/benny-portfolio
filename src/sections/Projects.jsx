import { ArrowUpRight } from "lucide-react"
import { BsGithub } from "react-icons/bs"
import { FaGithub } from "react-icons/fa"
import AnimatedBorderButton from "../components/AnimatedBorderButton"

const projects = [
  {
    title: "University Website",
    description:
      "Technology-focused tertiary institution web application is a high-performance student acquisition and information portal. Architected with an intuitive, responsive user interface and fluid transitions, the platform is engineered to optimize the consumer journey from prospective discovery to enrollment. Utilizing a lightweight, frontend-optimized stack, it establishes immediate institutional authority through an interactive academic catalog and a real-time admissions dashboard, minimizing user friction across mobile and desktop devices.",
    image: "/projects/website1.png",
    tags: ["ReactJs", "NodeJs", "ExpressJs", "MongoDB"],
    link: "https://pnit.netlify.app",
    github: {
      frontend: "https://github.com/bennymagni/PNIT-Frontend",
      backend: "https://github.com/bennymagni/PNIT-backend",
    },
  },

  {
    title: "C2B Automotive Acquisition Engine",
    description:
      "An automated tool that filters consumer vehicles before they undergo a physical appraisal. Sellers input specific vehicle data, which the system checks against corporate buying criteria in real time. If a vehicle qualifies, it automatically receives a conditional purchase offer and a secure verification code to schedule an on-site inspection. If it fails to meet the criteria, the system automatically rejects the submission to save the company time and resources.",
    image: "/projects/website3.png",
    tags: ["ReactJs", "NodeJs", "ExpressJs", "MongoDB"],
    link: "https://benny-car-sale-app.netlify.app/",
    github: {
      frontend: "https://github.com/bennymagni/CarSaleApp",
      backend: "https://github.com/bennymagni/car-sale-app-backend",
    },
  },

  {
    title: "Highend Restaurant Website",
    description:
      "a multi-page web app engineered for an elite culinary brand, acting as an elegant showcase of its gastronomic identity. The platform opens with a compelling, narrative-driven interface detailing the brand's uncompromising standards of culinary excellence and the profound sensory reasons to visit the physical venue. Beneath this conceptual framework lies a meticulous digital blueprint: immersive, high-definition visual galleries that establish immediate aesthetic authority, an expansive and fluidly navigated online menu catalog, and dedicated editorial profiles highlighting the global pedigree of its culinary masters. The entire digital journey culminates in a seamless, high-touch communication interface designed to facilitate effortless client acquisition and engagement.'",
    image: "/projects/website5.png",
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "https://benny-cuisine.netlify.app/",
    github: {
      frontend: "https://github.com/bennymagni/Benny-Cuisine-Restaurant",
      backend: "",
    },
  },

  {
    title: "Hotel Website",
    description:
      "The Bear Hotel landing page is a fast, responsive, single-page website built with modern frontend technologies like HTML5, CSS3, and JavaScript. Designed as a high-converting sales funnel, it showcases a premium hero interface and an interactive room catalog with smooth visual transitions. Because the code is lightweight and optimized for performance, it ensures fast loading speeds and smooth mobile browsing to minimize user friction.",
    image: "/projects/website4.png",
    tags: ["HTML", "CSS", "Javascript"],
    link: "https://thebearhotel.netlify.app/",
    github: {
      frontend: "https://github.com/bennymagni/The-Bear-Hotel",
      backend: "",
    },
  },

  {
    title: "Restaurant Landing page",
    description:
      "A dedicated digital storefront and landing page for a restaurant or food service brand. It is designed as an online menu, customer acquisition funnel, and brand presentation layer. Rather than using traditional, heavy server-rendered platforms, it is built as a decoupled frontend application, a single page application(SPA),  ensuring instantaneous page loads, reloads and global responsiveness. ",
    image: "/projects/website2.png",
    tags: ["CSS", "Javascript", "ReactJs"],
    link: "https://justjennys.netlify.app/",
    github: {
      frontend: "https://github.com/bennymagni/Restaurant",
      backend: "",
    },
  },
];

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded=full blur-3xl"/>
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mx-auto max-w-3xl mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase  animate-fade-in">Featured Work</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Projects that <span className="font-serif italic font-normal text-white"> make an impact</span>
                    </h2>
                    <p className="text-muted-foreground animate-fade-in animation-delay">
                        A selection of some of my most recent projects that solve real world problems 
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 ">
                    {projects.map((project, index) => (
                        <div key={index} className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                            <div className="relative overflow-hidden aspect-video">
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-900 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"/>
                                {/* overlay links */}
                                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                                    <a target='_blank' href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </a>
                                    <a target= "_blank" href={project.github.frontend} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                                        <BsGithub className="w-5 h-5"/>
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:translate-y-1 transition-all"/>
                                </div>
                                <p className="text-muted-foreground text-sm text-justify">{project.description}</p>
                                <div className="flex flex-wrap gap-2">{project.tags.map((tag, tagIdx) => (
                                    <span className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300" key={tagIdx}>{tag}</span>
                                ) )}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12 animate-fade-in animation-delay-500">
                    <a href="https://github.com/bennymagni" target="_blank">
                        <AnimatedBorderButton>
                        View all projects
                        <ArrowUpRight className="w-5 h-5"/>
                        </AnimatedBorderButton>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Projects