import { MotionValue, motion, useTransform } from "motion/react";

interface HeroSceneProps {
    progress: MotionValue<number>;
}

export default function HeroScene({ progress }: HeroSceneProps) {
    /*
    Hero Timeline

    0.00 → 0.30
  */

    const opacity = useTransform(progress, [0, 0.15], [1, 0]);

    const y = useTransform(progress, [0, 0.15], [0, -100]);

    return (
        <section
            className="
      sticky
      top-0
      h-screen
      overflow-hidden
      "
        >
            <motion.h1
                style={{
                    opacity,
                    y,
                }}
                className="
        nitro-text
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        text-[18rem]
        font-black
        tracking-wider
        select-none
        whitespace-nowrap
        "
            >
                NITRO
            </motion.h1>

            <div
                className="
        absolute
        inset-0
        -z-10
        bg-[radial-gradient(circle_at_center,#facc1520,transparent_60%)]
        "
            />
        </section>
    );
}
