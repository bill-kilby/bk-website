import LineColour from "../../../../../src/lib/components/Background/LineColour/LineColour.js";
import MapLineToColour from "../../../../../src/lib/components/Background/LineColour/LineColourMapper.js";

const lineColours = Object.values(LineColour).filter(
  (v): v is LineColour => typeof v === "number"
);

test.each(lineColours)(
    "Ensure_LineColourMapper_MapsForEveryColour_%s",
    (lineColour) => {
        // Act
        const result = MapLineToColour(lineColour);

        // Assert
        expect(result).not.toBeNull();

        expect(result.Darkmode).not.toBeNull();
        expect(result.Darkmode).not.toBe("");

        expect(result.Lightmode).not.toBeNull();
        expect(result.Lightmode).not.toBe("");
    }
);