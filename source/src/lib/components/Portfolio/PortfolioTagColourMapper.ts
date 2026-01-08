import { PortfolioTag } from "../../../data/contracts/PortfolioTag.js";

const cachedColourMapKey = "BillKilby.Dev_TagColourMap";
let colourMap: Record<PortfolioTag, string> | undefined;

function MapPortfolioTagToColour(tag : PortfolioTag) : string {
    if (!colourMap) colourMap = LoadColourMap();

    return colourMap[tag];
}

function LoadColourMap() : Record<PortfolioTag, string> {
    const cachedColourMap = sessionStorage.getItem(cachedColourMapKey);
    if (cachedColourMap){
        return JSON.parse(cachedColourMap);
    }

    const colourMap = CreateColourMap();
    sessionStorage.setItem(cachedColourMapKey, JSON.stringify(colourMap));
    return colourMap;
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