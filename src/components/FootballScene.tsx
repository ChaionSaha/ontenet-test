import { MotionValue, motion, useTransform } from "motion/react";

import footballer from "../assets/footballer-bg-image.png";

interface FootballSceneProps {
    progress: MotionValue<number>;
}

export default function FootballScene({ progress }: FootballSceneProps) {
    /*
    Timeline:
    0.30 → 0.65
  */

    const opacity = useTransform(
        progress,
        [0.25, 0.35, 0.6, 0.65],
        [0, 1, 1, 0],
    );

    const imageY = useTransform(progress, [0.3, 0.65], [80, -80]);

    const titleY = useTransform(progress, [0.3, 0.4], [100, 0]);

    return (
        <section className="sticky top-0 h-screen overflow-hidden">
            <motion.img
                src={footballer}
                alt="Footballer"
                style={{
                    opacity,
                    y: imageY,
                }}
                className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
            />

            <motion.div
                style={{
                    opacity,
                    y: titleY,
                }}
                className="
          absolute
          inset-0
          flex
          flex-col
          items-center
          justify-center
          text-center
        "
            >
                <h2
                    className="
            text-7xl
            font-black
            tracking-[12px]
          "
                >
                    SINCE 2002
                </h2>

                <h3
                    className="
            mt-6
            text-8xl
            font-black
            uppercase
          "
                >
                    PRODUCING
                </h3>
            </motion.div>
        </section>
    );
}
