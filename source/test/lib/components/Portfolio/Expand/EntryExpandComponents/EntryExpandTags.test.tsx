import { render, screen } from "@testing-library/react";
import { PortfolioTechnology } from "../../../../../../src/data/contracts/PortfolioTechnology.js";
import EntryExpandTags from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandTags.js";

test("EntryExpandTags_RendersATag_PerTechnology", () => {
    // Assemble
    const technologies = [
        PortfolioTechnology.CSharp,
        PortfolioTechnology.CSharp,
        PortfolioTechnology.CSharp,
    ]

    // Act
    render(<EntryExpandTags technologies={technologies} />);

    // Assert
    const tags = screen.getAllByText(PortfolioTechnology.CSharp);
    expect(tags).toHaveLength(3);
});