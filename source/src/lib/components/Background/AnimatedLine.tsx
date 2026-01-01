import { useEffect, useState } from "react";
import AnimatedLineType from "./AnimatedLineType.js";
import type LineColour from "./LineColour/LineColour.js";
import MapLineToColour from "./LineColour/LineColourMapper.js";

type AnimatedLineProps = {
    lineType : AnimatedLineType;
    colour : LineColour;
    delay : number;
}

function AnimatedLine({lineType, colour, delay} : AnimatedLineProps){
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
        setAnimate(true);
        }, delay);

        return () => clearTimeout(timer);
    }, []);

    const mappedColour = MapLineToColour(colour);

    switch (lineType){
        case AnimatedLineType.Vertical:
            return (
                <div className={`w-full h-full duration-4000 origin-top ease-linear
                                ${animate ? "scale-y-100" : "scale-y-0"}`}
                    style={{ backgroundColor: mappedColour.Lightmode}}>
                </div>
            );
        case AnimatedLineType.Horizontal:
            return (
                <div className={`w-full h-full duration-4000 origin-left ease-linear
                                ${animate ? "scale-x-100" : "scale-x-0"}`}
                    style={{ backgroundColor: mappedColour.Lightmode}}>
                </div>
            );
        default:
            throw new Error(`Invalid lineType passed into AnimatedLine: ${lineType}.`);
    }
}

export default AnimatedLine;