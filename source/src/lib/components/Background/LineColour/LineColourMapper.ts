import type LineColour from "./LineColour.js";
import type { MappedLineColour } from "./MappedLineColour.js";

function MapLineToColour(colour : LineColour) : MappedLineColour {
    return {
        Darkmode: "",
        Lightmode: ""
    }
}

export default MapLineToColour;