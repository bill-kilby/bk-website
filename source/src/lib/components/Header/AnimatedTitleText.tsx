import { useEffect, useState } from "react";

const maxFrames : number = 30;

function AnimatedTitleText() {
    const [frame, setFrame] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
        setFrame(prev => {
            if (prev >= maxFrames) {
                clearInterval(timer);
                return prev;
            }
            return prev + 1;
        });
        }, 125);

        return () => clearInterval(timer);
    }, []);

    const text = GetTextForFrame(frame);

    return (
        <>
            <span>
                {text[0]}
            </span>
            <span className="text-amber-100">
                {text[1]}
            </span>
        </>
    )
}

function GetTextForFrame(frame : number) : [string, string] {
    switch (frame){
        case 0:
            return ["W", ""];
        case 1:
            return ["Wi", ""];
        case 2:
            return ["Wil", ""];
        case 3:
            return ["Will", ""];
        case 4:
        case 5:
        case 6:
            return ["Willi", ""];
        case 7:
            return ["Will", ""];
        case 8:
            return ["Wil", ""];
        case 9:
            return ["Wi", ""];
        case 10:
            return ["W", ""];
        case 11:
        case 12:
        case 13:
            return ["", ""];
        case 14:
            return ["B", ""];
        case 15:
            return ["Bi", ""];
        case 16:
            return ["Bil", ""];
        case 17:
        case 18:
        case 19:
            return ["Bill", ""];
        case 20:
            return ["Bill", "k"];
        case 21:
            return ["Bill", "ki"];
        case 22:
            return ["Bill", "kil"];
        case 23:
            return ["Bill", "kilb"];
        case 24:
        case 25:
            return ["Bill", "kilby"];
        case 26:
            return ["Bill", "kilby."];
        case 27:
            return ["Bill", "kilby.d"];
        case 28:
            return ["Bill", "kilby.de"];
        default:
            return ["Bill", "kilby.dev"]
    }
}

export default AnimatedTitleText;