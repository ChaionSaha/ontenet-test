import type { MotionValue } from "motion";
import { motion, useMotionValueEvent, useTransform } from "motion/react";
import blue from "../assets/blue-can.png";
import red from "../assets/red-can.png";
import violet from "../assets/violet-can.png";
import yellow from "../assets/yellow-can.png";
import SingleFlavor from "./SingleFlavor";

const flavors = [
    {
        image: yellow,
        name: "nitro eng",
        price: "10.58",
        scale: 0.9,
    },
    {
        image: red,
        name: "nitro red",
        price: "11.00",
        scale: 0.9,
    },
    {
        image: blue,
        name: "nitro sky",
        price: "11.00",
        scale: 0.9,
    },
    {
        image: violet,
        name: "nitro blue",
        price: "10.58",
        scale: 0.9,
    },
];

export default function FlavorCanGroup({
    progress,
}: {
    progress: MotionValue<number>;
}) {
    const opacity = useTransform(progress, [0, 0.5, 0.8, 1], [0, 0, 0.7, 1]);
    // console.log(opacity);

    useMotionValueEvent(opacity, "change", (value) => {
        console.log("opacity: ", value);
    });

    return (
        <div
            id="flavor-can-group"
            className="relative h-screen flex items-center"
        >
            <div
                className="absolute w-96 h-96 bg-white inset-1/2"
                style={{
                    filter: "blur(400px)",
                    transform: "translateX(-50%) ",
                    zIndex: "-1",
                }}
            ></div>
            <div
                className="grid grid-cols-5 items-end w-full z-10 text-white font-outfit"
                style={{
                    transform: "translateY(5%)",
                }}
            >
                {flavors.slice(0, 2).map((flavor) => (
                    <SingleFlavor key={flavor.name} flavor={flavor} />
                ))}
                <div
                    className="text-center relative"
                    style={{
                        transform: "translateY(60%)",
                    }}
                >
                    <motion.div
                        className="absolute h-8 w-[70%] top-[-40%] left-1/2 translate-x-[-50%] bg-[#828282] -z-1"
                        style={{
                            opacity,
                            borderRadius: "50%",
                        }}
                    ></motion.div>
                    <p className="text-2xl font-bold uppercase text-center font-changa italic">
                        Nitro Green
                    </p>
                    <p className="text-white/50 text-lg">High Intensity</p>
                    <p className="font-extrabold text-2xl">11.00 $</p>
                </div>
                {flavors.slice(2).map((flavor) => (
                    <SingleFlavor key={flavor.name} flavor={flavor} />
                ))}
            </div>
        </div>
    );
}
