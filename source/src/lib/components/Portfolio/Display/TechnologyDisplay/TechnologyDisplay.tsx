import type { PortfolioTechnology } from "../../../../../data/contracts/PortfolioTechnology.js";
import TechnologyTag from "./TechnologyTag.js"

type TechnologyDisplayProps = {
    technologies : PortfolioTechnology[]
}

function TechnologyDisplay( { technologies } : TechnologyDisplayProps ){
    return (
        <div className="w-full flex flex-wrap justify-left gap-4 pt-1">
            {
                technologies.map((technology, index) => (
                    <TechnologyTag key={index} technology={technology} />
                ))
            }
        </div>
    )
}

export default TechnologyDisplay;