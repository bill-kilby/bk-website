import type { PortfolioTag } from "../../../data/contracts/PortfolioTag.js";
import MapPortfolioTagToColour from "./PortfolioTagColourMapper.js";

type PortfolioTagDisplayProps = {
    tag : PortfolioTag | undefined;
}

function PortfolioTagDisplay( {tag} : PortfolioTagDisplayProps){
    if (tag === undefined){
        console.error(`Somehow, an undefined tag made it past the integration tests: ${tag}`);
        return;
    }

    return (
        <div 
            className="w-fit h-fit py-0.5 px-2 text-center italic text-gray-100 rounded-lg"
            style={{ backgroundColor: MapPortfolioTagToColour(tag!)}}>
                {tag} 
        </div>
    )
}

export default PortfolioTagDisplay;