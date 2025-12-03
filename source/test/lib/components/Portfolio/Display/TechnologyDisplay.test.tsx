import { render, screen } from "@testing-library/react";
import { PortfolioTag } from "../../../../../src/data/contracts/PortfolioTag.js";
import EntryTagDisplay from "../../../../../src/lib/components/Portfolio/Display/EntryTagDisplay.js";

test("TagDisplay_RendersATag_PerTag", () => {
    // Assemble
    const tags = [
        PortfolioTag.CSharp,
        PortfolioTag.CSharp,
        PortfolioTag.CSharp,
    ]

    // Act
    render(<EntryTagDisplay tags={tags} />);

    // Assert
    const renderedTags = screen.getAllByText(PortfolioTag.CSharp);
    expect(renderedTags).toHaveLength(3);
});