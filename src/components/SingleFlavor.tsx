import { motion, MotionValue, useTransform } from "motion/react";

export default function SingleFlavor({
    progress,
    flavor,
}: {
    progress: MotionValue<number>;
    flavor: {
        image: string;
        name: string;
        x: number;
        rotate: number;
    };
}) {
    const opacity = useTransform(progress, [0.6, 0.7], [0, 1]);

    const labelOpacity = useTransform(progress, [0.8, 0.9], [0, 1]);
    const x = useTransform(progress, [0.65, 0.85], [0, flavor.x]);

    const rotate = useTransform(progress, [0.65, 0.85], [0, flavor.rotate]);

    const scale = useTransform(progress, [0.65, 0.85], [0.8, 1]);

    return (
        <motion.div
            key={flavor.name}
            style={{
                opacity,
                x,
                scale,
                rotate,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-30
              -translate-x-1/2
              -translate-y-1/2
            "
        >
            <motion.img
                src={flavor.image}
                alt={flavor.name}
                className="w-[320px]"
            />

            <motion.p
                style={{
                    opacity: labelOpacity,
                }}
                className="
                mt-4
                text-center
                text-xl
                font-bold
                uppercase
                tracking-[6px]
              "
            >
                {flavor.name}
            </motion.p>
        </motion.div>
    );
}
