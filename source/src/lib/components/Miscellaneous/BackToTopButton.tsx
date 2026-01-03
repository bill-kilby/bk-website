import { useContext } from "react";
import { ScrollPercentContext } from "../../contexts/ScrollPercentContext.js";

function BackToTopButton(){
    const scroll = useContext(ScrollPercentContext);
    const position = Math.min((scroll * 4) - 150, 0);

    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button onClick={handleClick}
                className="fixed z-50 px-4 pb-2 bg-oat-500/90 rounded-b-2xl lg:rounded-br-none
                        left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-0
                        text-2xl lg:text-3xl font-bold text-amber-100
                        border-amber-700 border-3 border-t-0 lg:border-r-0
                        text-shadow-xs text-shadow-gray-900
                        cursor-pointer hover:bg-amber-500 transition-colors duration-500"
                style={{top: position}}>
            Back Up
        </button>
    )
};

export default BackToTopButton;