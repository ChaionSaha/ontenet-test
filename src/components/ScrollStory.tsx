import { useRef } from "react";

import { useScroll } from "framer-motion";

import FlavorsScene from "./FlavorsScene";
import FootballScene from "./FootballScene";
import HeroScene from "./HeroScene";
import Navbar from "./Navbar";

import CanActor from "./CanActor";
import FlavorCanGroup from "./FlavorCanGroup";

export default function ScrollStory() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <>
            <Navbar />

            <div ref={containerRef} className="relative h-[300vh]">
                <HeroScene progress={scrollYProgress} />

                <FootballScene progress={scrollYProgress} />

                <FlavorsScene />

                <CanActor progress={scrollYProgress} />

                <FlavorCanGroup progress={scrollYProgress} />
            </div>
        </>
    );
}
