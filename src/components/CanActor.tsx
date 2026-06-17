import { MotionValue, motion, useTransform } from "framer-motion";

import can from "../assets/can.png";

interface CanActorProps {
    progress: MotionValue<number>;
}

export default function CanActor({ progress }: CanActorProps) {
    const scale = useTransform(progress, [0, 0.5, 0.6, 1], [2, 3, 3, 1.7]);
    const rotate = useTransform(progress, [0, 0.3, 0.65, 1], [0, 0, 0, -90]);
    const y = useTransform(progress, [0, 0.5, 0.8, 1], [0, 0, 0, -45]);

    return (
        <motion.div
            style={{
                scale,
                rotate,
                // rotateX,
                y,
                x: 30,
            }}
            className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none transform-gpu will-change-transform"
            id="can-actor"
        >
            {/* Shadow */}
            <div className="absolute left-1/2 top-[85%] h-10 w-56 -translate-x-1/2 rounded-full bg-black/40 blur-3xl" />

            {/* Floating Can */}
            <motion.img
                src={can}
                alt="Nitro Can"
                className="relative z-10 w-112.5 transform-gpu will-change-transform select-none"
                draggable={false}
            />
        </motion.div>
    );
}
