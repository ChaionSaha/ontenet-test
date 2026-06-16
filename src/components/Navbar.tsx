import { motion } from "motion/react";

const links = ["Home", "Shop", "About", "Gallery", "Contact"];

export default function Navbar() {
    return (
        <motion.nav
            initial={{
                opacity: 0,
                y: -40,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.8,
            }}
            className="fixed top-0 left-0 z-100 w-full"
        >
            <div className="flex items-center justify-between px-12 py-8 gap-60">
                <h1 className="text-2xl font-black tracking-[6px] text-primary font-changa italic">
                    NITRO
                </h1>

                <ul className="flex gap-10 grow justify-between">
                    {links.map((link) => (
                        <li
                            key={link}
                            className="cursor-pointer text-sm uppercase tracking-[4px] transition-colors duration-300 text-white hover:text-primary"
                        >
                            {link}
                        </li>
                    ))}
                </ul>
                <button className="py-2.5 px-12 border border-primary hover:border-white bg-primary text-black hover:bg-transparent hover:text-white duration-150 cursor-pointer">
                    Buy Now
                </button>
            </div>
        </motion.nav>
    );
}
