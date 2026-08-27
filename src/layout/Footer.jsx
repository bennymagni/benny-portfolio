import { BsGithub, BsLinkedin, BsTwitterX } from "react-icons/bs";


const socialLinks = [
  { icon: BsGithub, href: "#", label: "GitHub" },
  { icon: BsLinkedin, href: "#", label: "LinkedIn" },
  { icon: BsTwitterX, href: "#", label: "Twitter" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 border-t border-border">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="text-center md:text-left">
                        <a href="" className="text-xl font-bold tracking-tight">
                            <img src='../bblogo.png' style={{height:'5rem'}}/>
                        </a>
                    </div>

                    <div className="flex flex-col">
                        <nav className="flex flex-wrap justify-center gap-6">
                            {footerLinks.map((link) => (
                                <a href={link.href} key={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                        <div className=" md:flex md:flex-col md:justify-center md:items-center mt-2">
                            <p className="text-sm text-muted-foreground">
                                &copy; {currentYear} Benny Benson. All rights reserved
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <a href={social.href} key={social.label} aria-label={social.label} className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all">
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer