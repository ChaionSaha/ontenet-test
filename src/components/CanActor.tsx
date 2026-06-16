import { MotionValue, motion, useTransform } from "framer-motion";

import can from "../assets/can.png";

interface CanActorProps {
    progress: MotionValue<number>;
}

export default function CanActor({ progress }: CanActorProps) {
    /*
    Timeline

    0.00–0.30 Hero
    0.30–0.65 Football
    0.65–1.00 Flavors
  */

    const scale = useTransform(progress, [0, 0.3, 0.65, 1], [1, 1.4, 1.2, 1]);

    const y = useTransform(progress, [0, 0.3, 0.65, 1], [0, -280, -120, 0]);

    const rotate = useTransform(progress, [0, 0.3, 0.65, 1], [0, 25, 10, 0]);

    const labelOpacity = useTransform(progress, [0.8, 0.9], [0, 1]);

    return (
        <>
            <motion.div
                style={{
                    scale,
                    y,
                    rotate,
                    rotateX: 10,
                    rotateY: 15,
                }}
                className="
          fixed
          left-1/2
          top-1/2
          z-40
          -translate-x-1/2
          -translate-y-1/2
          pointer-events-none
          transform-gpu
          will-change-transform
        "
            >
                {/* Shadow */}
                <div
                    className="
            absolute
            left-1/2
            top-[85%]
            h-10
            w-56
            -translate-x-1/2
            rounded-full
            bg-black/40
            blur-3xl
          "
                />

                {/* Floating Can */}
                <motion.img
                    animate={{
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    src={can}
                    alt="Nitro Can"
                    className="
            relative
            z-10
            w-[450px]
            transform-gpu
            will-change-transform
            select-none
          "
                    draggable={false}
                />
            </motion.div>

            {/* Center Flavor Label */}
            <motion.p
                style={{
                    opacity: labelOpacity,
                }}
                className="
          fixed
          left-1/2
          top-[72%]
          z-40
          -translate-x-1/2
          text-xl
          font-bold
          uppercase
          tracking-[6px]
          pointer-events-none
        "
            >
                Nitro
            </motion.p>
        </>
    );
}
