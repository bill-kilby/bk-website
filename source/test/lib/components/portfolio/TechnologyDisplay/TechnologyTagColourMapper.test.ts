import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import MapTechnologyToColour from "../../../../../src/lib/components/Portfolio/Display/TechnologyDisplay/TechnologyTagColourMapper.js";


test("MapTechnologyToColour_ForValidTechnology_ReturnsColour", () => {
    // Assemble
    const technology = PortfolioTechnology.CSharp;

    // Act
    let result = MapTechnologyToColour(technology);

    // Assert
    expect(result).not.toBeNull();
    expect(result).not.toBe("");
});