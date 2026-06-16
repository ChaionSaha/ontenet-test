import { motion } from "motion/react";

export default function SingleFlavor({
    flavor,
}: {
    flavor: {
        image: string;
        name: string;
        price: string;
        scale: number;
    };
}) {
    return (
        <motion.div
            key={flavor.name}
            style={{
                scale: flavor.scale,
            }}
            className="flex flex-col items-center shadow"
        >
            <img src={flavor.image} alt={flavor.name} className="w-fit" />

            <div className="mt-6 text-center">
                <p className="text-2xl font-bold uppercase font-changa italic">
                    {flavor.name}
                </p>
                <p className="text-white/50 text-lg">High Intensity</p>
                <p className="font-extrabold text-2xl">{flavor.price} $</p>
            </div>
        </motion.div>
    );
}
