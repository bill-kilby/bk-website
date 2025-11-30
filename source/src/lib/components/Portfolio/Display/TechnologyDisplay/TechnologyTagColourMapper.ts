import { PortfolioTechnology } from "../../../../../data/contracts/PortfolioTechnology.js";

function MapTechnologyToColour(technology : PortfolioTechnology) : string {

    switch (technology){
        case PortfolioTechnology.CSharp:
            return "#ff12ff";
        default:
            console.error(`Technology does not have corresponding colour in mapper: ${technology}`);
            return "";
    }
}

export default MapTechnologyToColour;