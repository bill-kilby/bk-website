import { useEffect, useState } from "react";
import AnimatedLineType from "./AnimatedLineType.js";
import type LineColour from "./LineColour/LineColour.js";
import MapLineToColour from "./LineColour/LineColourMapper.js";

type AnimatedLineProps = {
    lineType : AnimatedLineType;
    colour : LineColour;
}

function AnimatedLine({lineType, colour} : AnimatedLineProps){
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    const mappedColour = MapLineToColour(colour);

    switch (lineType){
        case AnimatedLineType.Vertical:
            return (
                <div className={`w-full h-full duration-4000 ease-linear origin-top shadow-md shadow-black
                                ${animate ? "scale-y-100" : "scale-y-0"}`}
                    style={{ backgroundColor: mappedColour.Lightmode}}>
                </div>
            );
        case AnimatedLineType.Horizontal:
            return (
                <div className={`w-full h-full duration-4000 ease-linear origin-left shadow-md shadow-black
                                ${animate ? "scale-x-100" : "scale-x-0"}`}
                    style={{ backgroundColor: mappedColour.Lightmode}}>
                </div>
            );
        default:
            throw new Error(`Invalid lineType passed into AnimatedLine: ${lineType}.`);
    }
}

export default AnimatedLine;