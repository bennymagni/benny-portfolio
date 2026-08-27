const experiences = [
    {
        period: "2026 - Present",
        role: "IT Officer",
        company: "Prestige Institute Of technology",
        description: "overseeing the company's digital infrastructure by managing networks, hardware lifecycle, cybersecurity protocols, and internal helpdesk support to ensure maximum operational uptime. in-house engineer building, designing and maintaining custom software solutions and API integrations tailored to automate business workflows.",
        technologies: ["React", "ExpressJs", "MondoDB", "NodeJs"],
        current:true
    },
    
    {
        period: "2025 - 2026",
        role: "Chief Technical Officer",
        company: "Wolf Technologies",
        description: "defined the long-term technical vision and architectural roadmap for the proprietary learning platforms, virtual code editors, and automated grading systems. collaborated closely with curriculum leads to ensure internal software tools seamlessly support modern programming language stacks.",
        technologies: ["React", "ExpressJs", "MondoDB", "NodeJs"],
        current:false
    },

    
    {
        period: "2024 - 2025",
        role: "Programming Instructor",
        company: "Open Labs",
        description: "designed and delivered hands-on instructional lessons, live coding demonstrations, and practical workshops across various modern programming languages and frameworks to build students' industry-ready tech skills. provided continuous learning support by debugging student code, conducting rigorous code reviews, and providing constructive feedback on  projects",
        technologies: ["React", "ExpressJs", "MondoDB", "NodeJs", "mySQL", "Python"],
        current:false
    },

    
    {
        period: "2022 - 2024",
        role: "Media & IT Officer",
        company: "C.R.M Ghana Ltd",
        description: "oversaw the complete lifecycle of the organization's technical ecosystem by managing all computer hardware infrastructure, software deployments, and system maintenance. served as the core technical lead for all events, configuring and operating specialized presentation software to display seamless multimedia content.",
        technologies: ["EasyWorship", "EasySlide", "Microsoft Powerpoint", "LP"],
        current:false
    }

    

]


const Experience = () => {
    return (
        <section id="experience" className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Career Jourmey</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Experience that <span className="font-serif italic font-normal text-white"> speaks volumes.</span>
                    </h2>

                    <p className="text-muted-foreground animate-fade-in animation-delay-200">
                        A timeline of my professional growth from young Software Engineering graduate to Software Engineering Professional
                    </p>
                </div>

                <div className="relative">
                    <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32, 178, 166, 0.8)]"/>

                    <div className="space-y-12">
                        {experiences.map((experience, index) => (
                            <div key={index} className="relative grid md:grid-cols-2 gap-8 animate-fade-in " style={{ animationDelay: `${(index + 1) * 100}ms` }}>

                                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                                    {experience.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"/>}
                                </div>

                                <div className={`pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-16 " : "md:col-start-2 md:pl-16"}`}>
                                    <div className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 `}>
                                        <span className="text-sm text-primary font-medium">{experience.period}</span>
                                        <h3 className="text-xl font-semibold mt-2">{experience.role}</h3>
                                        <p className="text-muted-foreground">{experience.company}</p>
                                        <p className="text-justify text-sm text-muted-foreground mt-4">{experience.description}</p>
                                        <div className={`flex flex-wrap gap-2 mt-4`}>{experience.technologies.map((stack, stackIdx) => (
                                            <span className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground" key={stackIdx}>{stack}</span>
                                        ))}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience