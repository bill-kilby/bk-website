import type { PortfolioTechnology } from "../../../../../data/contracts/PortfolioTechnology.js";
import MapTechnologyToColour from "./TechnologyTagColourMapper.js";

type TechnologyTagProps = {
    technology : PortfolioTechnology | undefined;
}

function TechnologyTag( {technology} : TechnologyTagProps){
    if (technology === undefined){
        console.error(`Somehow, an undefined technology made it past the integration tests: ${technology}`);
        return;
    }

    return (
        <div 
            className="w-fit h-fit py-0.5 px-2 text-center italic text-gray-100 rounded-lg"
            style={{ backgroundColor: MapTechnologyToColour(technology!)}}>
                {technology} 
        </div>
    )
}

export default TechnologyTag;