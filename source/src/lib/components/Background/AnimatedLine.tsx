import { useEffect, useState } from "react";
import AnimatedLineType from "./AnimatedLineType.js";

type AnimatedLineProps = {
    lineType : AnimatedLineType;
}

// TODO: Add tests for this, ensuring that each lineType does not throw an error.

function AnimatedLine({lineType} : AnimatedLineProps){
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    switch (lineType){
        case AnimatedLineType.Vertical:
            return (
                <div className={`w-full h-full duration-5000 bg-amber-500 ease-linear origin-top
                                ${animate ? "scale-y-100" : "scale-y-0"}`}>
                </div>
            );
        case AnimatedLineType.Horizontal:
            return (
                <div className={`w-full h-full duration-5000 bg-amber-500 ease-linear origin-left
                                ${animate ? "scale-x-100" : "scale-x-0"}`}>
                </div>
            );
        default:
            throw new Error(`Invalid lineType passed into AnimatedLine: ${lineType}.`);
    }
}

export default AnimatedLine;