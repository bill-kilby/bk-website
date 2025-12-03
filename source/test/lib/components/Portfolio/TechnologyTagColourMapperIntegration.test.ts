import { PortfolioTag } from "../../../../src/data/contracts/PortfolioTag.js";
import MapPortfolioTagToColour from "../../../../src/lib/components/Portfolio/PortfolioTagColourMapper.js";

const tags = Object.values(PortfolioTag);

test.each(tags)(
    "Ensure_TagHasMappedColour_%s",
    async (tag) => {
    // Assemble

    // Act
    let result = MapPortfolioTagToColour(tag);

    // Assert
    expect(result).not.toBeNull();
    expect(result).not.toBe("");
    }
);