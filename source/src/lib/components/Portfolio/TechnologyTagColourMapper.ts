import { PortfolioTechnology } from "../../../data/contracts/PortfolioTechnology.js";

function MapTechnologyToColour(technology : PortfolioTechnology) : string {

    switch (technology){
        // TODO: Add proper colours when styling is added.
        case PortfolioTechnology.MagicaVoxel:
        case PortfolioTechnology.Python:
        case PortfolioTechnology.Unity:
        case PortfolioTechnology.CSharp:
            return "#ff12ff";
        default:
            console.error(`Technology does not have corresponding colour in mapper: ${technology}`);
            return "";
    }
}

export default MapTechnologyToColour;