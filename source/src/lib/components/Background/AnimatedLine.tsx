import { useEffect, useState } from "react";

function AnimatedLine(){
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    return (
        <div className={`w-full h-full duration-5000 bg-amber-500 ease-linear origin-top
                        ${animate ? "scale-y-100" : "scale-y-0"}`}>
        </div>
    )
}

export default AnimatedLine;