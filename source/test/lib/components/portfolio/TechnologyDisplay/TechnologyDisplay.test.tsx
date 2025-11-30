import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import { render, screen } from "@testing-library/react";
import TechnologyDisplay from "../../../../../src/lib/components/Portfolio/Display/TechnologyDisplay/TechnologyDisplay.js";

test("TechnologyDisplay_RendersATag_PerTechnology", () => {
    // Assemble
    const technologies = [
        PortfolioTechnology.CSharp,
        PortfolioTechnology.CSharp,
        PortfolioTechnology.CSharp,
    ]

    // Act
    render(<TechnologyDisplay technologies={technologies} />);

    // Assert
    const tags = screen.getAllByText(PortfolioTechnology.CSharp);
    expect(tags).toHaveLength(3);
});