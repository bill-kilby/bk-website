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
        case PortfolioTag.Flask:
        case PortfolioTag.Haskell:
        case PortfolioTag.MySQL:
        case PortfolioTag.FFmpeg:
        case PortfolioTag.Tailwind:
        case PortfolioTag.Prolog:
        case PortfolioTag.Docker:
        case PortfolioTag.HTML:
        case PortfolioTag.Blockbench:
        case PortfolioTag.Aseprite:
        case PortfolioTag.Valgrind:
        case PortfolioTag.C:
        case PortfolioTag.JavaScript:
        case PortfolioTag.MachineLearning:
        case PortfolioTag.OpenGL:
        case PortfolioTag.Django:
        case PortfolioTag.RegEx:
        case PortfolioTag.GeniusSports:
        case PortfolioTag.Kubernetes:
        case PortfolioTag.NSubstitute:
        case PortfolioTag.Terraform:
        case PortfolioTag.TriJam:
        case PortfolioTag.CSharp:
            return "#ff12ff";
        default:
            console.error(`Tag does not have corresponding colour in mapper: ${tag}`);
            return "";
    }
}

export default MapPortfolioTagToColour;