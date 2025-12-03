import { PortfolioTag } from "../../../../src/data/contracts/PortfolioTag.js";
import MapPortfolioTagToColour from "../../../../src/lib/components/Portfolio/PortfolioTagColourMapper.js";

test("MapTagToColour_ForValidTag_ReturnsColour", () => {
    // Assemble
    const tag = PortfolioTag.CSharp;

    // Act
    let result = MapPortfolioTagToColour(tag);

    // Assert
    expect(result).not.toBeNull();
    expect(result).not.toBe("");
});