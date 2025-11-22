import type { PortfolioTechnology } from "../../../../data/contracts/PortfolioTechnology.js"
import TechnologyTag from "./TechnologyTag.js"

type TechnologyDisplayProps = {
    technologies : PortfolioTechnology[]
}

function TechnologyDisplay( { technologies } : TechnologyDisplayProps ){
    return (
        <div className="w-full grid grid-cols-4 gap-2 place-content-between pt-1">
            {
                technologies.map((technology, index) => (
                    <TechnologyTag key={index} technology={technology} />
                ))
            }
        </div>
    )
}

export default TechnologyDisplay;