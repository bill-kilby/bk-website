import { render } from "@testing-library/react";
import AnimatedLineType from "../../../../src/lib/components/Background/AnimatedLineType.js";
import AnimatedLine from "../../../../src/lib/components/Background/AnimatedLine.js";
import LineColour from "../../../../src/lib/components/Background/LineColour/LineColour.js";

const lineTypes = Object.values(AnimatedLineType).filter(
  (v): v is AnimatedLineType => typeof v === "number"
);

test.each(lineTypes)(
    "Ensure_AnimatedLine_RendersFor_%s",
    (lineType) => {
        // Act + Assert
        expect(() => {
            render(<AnimatedLine lineType={lineType as AnimatedLineType} colour={LineColour.ColourOne} delay={0} />);
        }).not.toThrowError();
    }
);