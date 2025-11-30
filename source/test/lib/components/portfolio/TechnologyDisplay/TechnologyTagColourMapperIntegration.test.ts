import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import MapTechnologyToColour from "../../../../../src/lib/components/Portfolio/Display/TechnologyDisplay/TechnologyTagColourMapper.js";

const technologies = Object.values(PortfolioTechnology);

test.each(technologies)(
    "Ensure_TechnologyHasMappedColour_%s",
    async (technology) => {
    // Assemble

    // Act
    let result = MapTechnologyToColour(technology);

    // Assert
    expect(result).not.toBeNull();
    expect(result).not.toBe("");
    }
);