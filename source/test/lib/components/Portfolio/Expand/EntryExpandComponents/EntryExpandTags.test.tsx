import { render, screen } from "@testing-library/react";
import EntryExpandTags from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandTags.js";
import { PortfolioTag } from "../../../../../../src/data/contracts/PortfolioTag.js";

test("EntryExpandTags_RendersATag_PerTag", () => {
    // Assemble
    const tags = [
        PortfolioTag.CSharp,
        PortfolioTag.CSharp,
        PortfolioTag.CSharp,
    ]

    // Act
    render(<EntryExpandTags tags={tags} />);

    // Assert
    const renderedTags = screen.getAllByText(PortfolioTag.CSharp);
    expect(renderedTags).toHaveLength(3);
});