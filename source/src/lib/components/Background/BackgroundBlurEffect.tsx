import { useContext } from "react";
import { ScrollPercentContext } from "../../contexts/ScrollPercentContext.js";

function BackgroundBlurEffect() {
    const scroll = useContext(ScrollPercentContext);
    const blurAmount = Math.min((scroll * 0.35) - 2.5, 15);

    return (
        <div
            className="fixed inset-0 z-50"
            style={{
                backdropFilter: `blur(${blurAmount}px)`,
                WebkitBackdropFilter: `blur(${blurAmount}px)`,
            }}
        />
    );
}

export default BackgroundBlurEffect;