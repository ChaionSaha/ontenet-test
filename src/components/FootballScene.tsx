import { motion } from "motion/react";
import footballer from "../assets/footballer-bg-image.png";

export default function FootballScene() {
    /*
    Timeline:
    0.30 → 0.65
  */

    return (
        <section className="h-screen overflow-hidden grid lg:grid-cols-2 gap-20 px-12">
            <motion.img
                src={footballer}
                alt="Footballer"
                className="h-full w-full object-cover rounded-xl"
            />

            <motion.div className="flex flex-col items-center justify-center  z-50 font-changa text-[10rem] leading-none font-bold text-primary italic">
                SINCE <br /> 2002 <br />
                PROD <br />
                UCING
            </motion.div>
        </section>
    );
}
