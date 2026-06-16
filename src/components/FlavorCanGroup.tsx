import { MotionValue } from "motion/react";
import blue from "../assets/blue-can.png";
import red from "../assets/red-can.png";
import violet from "../assets/violet-can.png";
import yellow from "../assets/yellow-can.png";
import SingleFlavor from "./SingleFlavor";

interface FlavorCanGroupProps {
    progress: MotionValue<number>;
}

const flavors = [
    {
        image: yellow,
        name: "Yellow",
        x: -420,
        rotate: -24,
    },
    {
        image: red,
        name: "Red",
        x: -220,
        rotate: -8,
    },
    {
        image: blue,
        name: "Blue",
        x: 220,
        rotate: 8,
    },
    {
        image: violet,
        name: "Violet",
        x: 420,
        rotate: 24,
    },
];

export default function FlavorCanGroup({ progress }: FlavorCanGroupProps) {
    // const opacity = useTransform(progress, [0.6, 0.7], [0, 1]);

    // const labelOpacity = useTransform(progress, [0.8, 0.9], [0, 1]);

    return (
        <>
            {flavors.map((flavor) => (
                <SingleFlavor
                    key={flavor.name}
                    progress={progress}
                    flavor={flavor}
                />
            ))}
        </>
    );
}
