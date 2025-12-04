import { PortfolioTag } from "../../../data/contracts/PortfolioTag.js";

function MapPortfolioTagToColour(tag : PortfolioTag) : string {
    switch (tag){
        // TODO: Add proper colours when styling is added.#
        case PortfolioTag.Personal:
        case PortfolioTag.University:
        case PortfolioTag.Work:
        case PortfolioTag.MagicaVoxel:
        case PortfolioTag.Python:
        case PortfolioTag.Unity:
        case PortfolioTag.Java:
        case PortfolioTag.Microsoft:
        case PortfolioTag.Freelancing:
        case PortfolioTag.Blockbench:
        case PortfolioTag.CSharp:
            return "#ff12ff";
        default:
            console.error(`Tag does not have corresponding colour in mapper: ${tag}`);
            return "";
    }
}

export default MapPortfolioTagToColour;