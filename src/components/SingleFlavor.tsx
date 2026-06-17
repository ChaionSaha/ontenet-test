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
                // y: "5%",
            }}
            className="flex flex-col items-center shadow mt-auto"
        >
            <div className="relative">
                <img
                    src={flavor.image}
                    alt={flavor.name}
                    className="w-fit z-10"
                />
                <div
                    className="absolute h-8 w-full -bottom-2 left-0 bg-[#212121] -z-1"
                    style={{
                        borderRadius: "50%",
                    }}
                ></div>
            </div>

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
