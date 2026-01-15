import { render, screen } from "@testing-library/react";
import { PortfolioEntry } from "../../../../../src/data/contracts/PortfolioEntry.js";
import EntryDisplay from "../../../../../src/lib/components/Portfolio/Display/EntryDisplay.js";
import { PortfolioTag } from "../../../../../src/data/contracts/PortfolioTag.js";

test("EntryDisplay_RendersRelevantData", () => {
    // Assemble
    const entry = new PortfolioEntry(
        "Test Title",
        "Test Description",
        [PortfolioTag.CSharp],
        "TestThumbnail",
        ["TestImages"],
        ["Test.com"]
    );
    const expectedImagePath = `images/${entry.thumbnail}`;
    const expectedAltText = `${entry.title} Capsule`;

    // Act
    render(<EntryDisplay entry={entry} year="TestYear" />);

    // Assert
    expect(screen.getByText(entry.title)).toBeInTheDocument();
    
    expect(screen.getByRole("img")).toBeInTheDocument();
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", expectedImagePath);
    expect(img).toHaveAttribute("alt", expectedAltText);

    expect(screen.getByText(PortfolioTag.CSharp)).toBeInTheDocument();
});