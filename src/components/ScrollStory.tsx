import { useRef } from "react";

import { useScroll } from "framer-motion";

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

            <div ref={containerRef} className="relative">
                <HeroScene />
                <FootballScene />
                <FlavorCanGroup progress={scrollYProgress} />
                <CanActor progress={scrollYProgress} />
            </div>
        </>
    );
}
