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
            className="fixed top-0 left-0 z-50 w-full"
        >
            <div className="flex items-center justify-between px-12 py-8">
                <h1
                    className="
          text-2xl
          font-black
          tracking-[6px]
        "
                >
                    NITRO
                </h1>

                <ul className="flex gap-10">
                    {links.map((link) => (
                        <li
                            key={link}
                            className="
              cursor-pointer
              text-sm
              uppercase
              tracking-[4px]
              transition-colors
              duration-300
              hover:text-yellow-400
              "
                        >
                            {link}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.nav>
    );
}
