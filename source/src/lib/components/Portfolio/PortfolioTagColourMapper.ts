import { PortfolioTag } from "../../../data/contracts/PortfolioTag.js";

let colourMap: Record<PortfolioTag, string> | undefined;

function MapPortfolioTagToColour(tag : PortfolioTag) : string {
    if (!colourMap) colourMap = CreateColourMap();

    return colourMap[tag];
}

function CreateColourMap() : Record<PortfolioTag, string> {
    const map = {} as Record<PortfolioTag, string>;

    Object.values(PortfolioTag).forEach(tag => {
        map[tag] = GetRandomColour();
    });

    return map;
}

function GetRandomColour() : string {
    const colours : string[] = [
        "#d29433",
        "#d76130",
        "#c53b30",
        "#64391c"
    ];

    const selection = Math.floor(Math.random() * (colours.length));

    return colours[selection]!;
}

export default MapPortfolioTagToColour;