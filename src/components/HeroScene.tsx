import {
    FacebookIcon,
    InstagramIcon,
    LinkedinIcon,
    TwitterIcon,
} from "../icons";

const socialLinks = [
    {
        icon: FacebookIcon,
        title: "Facebook Icon",
        link: "https://www.facebook.com/",
    },
    {
        icon: InstagramIcon,
        title: "Instagram Icon",
        link: "https://www.instagram.com/",
    },
    {
        icon: TwitterIcon,
        title: "Twitter Icon",
        link: "https://x.com/",
    },
    {
        icon: LinkedinIcon,
        title: "Linkedin Icon",
        link: "https://www.linkedin.com/",
    },
];

export default function HeroScene() {
    return (
        <section className="h-screen overflow-hidden flex items-end justify-center relative">
            <div className="absolute inset-0 w-full h-full flex items-center justify-center -z-10">
                <h1 className="font-changa text-[35rem] font-bold tracking-wider select-none whitespace-nowrap italic text-primary">
                    NITRO
                </h1>
            </div>
            <div className="grid lg:grid-cols-3 p-12 gap-20">
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Enim deleniti tempore illo eaque esse ut ducimus veritatis
                    explicabo facere doloremque.
                </p>
                <div className="flex items-center justify-center gap-5">
                    <button className="py-2.5 px-12 border border-white bg-white text-black hover:bg-transparent hover:text-white duration-150 cursor-pointer">
                        Buy Now
                    </button>
                    <button className="py-2.5 px-12 border border-white bg-transparent hover:bg-white hover:text-black duration-150 cursor-pointer">
                        More Info
                    </button>
                </div>
                <div className="flex items-center gap-3 justify-end">
                    {socialLinks.map((link, index) => {
                        const Icon = link.icon;
                        return (
                            <a key={index} href={link.link} className="block">
                                <div className="rounded-full border border-primary p-3 text-primary">
                                    <Icon className="size-5" />
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>

            <div className="absolute w-full h-full inset-0 -z-10 bg-[radial-gradient(circle_at_center,#facc1520,transparent_60%)]" />
        </section>
    );
}
