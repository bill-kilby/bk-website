import LineColour from "./LineColour.js";
import type { MappedLineColour } from "./MappedLineColour.js";

function MapLineToColour(colour : LineColour) : MappedLineColour {
    const mappedColour = {
        Darkmode : "",
        Lightmode : ""
    }

    // TODO: Use these darkmode colours when (and if) I implement a darkmode version

    switch (colour){
        case LineColour.ColourOne:
            mappedColour.Lightmode = "#d29433";
            mappedColour.Darkmode = "#df3a34";
            break;
        case LineColour.ColourTwo:
            mappedColour.Lightmode = "#d76130";
            mappedColour.Darkmode= "#eabc60";
            break;
        case LineColour.ColourThree:
            mappedColour.Lightmode = "#c53b30";
            mappedColour.Darkmode = "#784335";
            break;
        case LineColour.ColourFour:
            mappedColour.Lightmode = "#64391c";
            mappedColour.Darkmode = "#52bcbc";
            break;
        default:
            throw new Error(`Invalid LineColour passed into MapLineToColour: ${colour}.`)
    }

    return mappedColour;
}

export default MapLineToColour;