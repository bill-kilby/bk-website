import { render, screen } from "@testing-library/react";
import { PortfolioEntry } from "../../../../../src/data/contracts/PortfolioEntry.js";
import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import EntryDisplay from "../../../../../src/lib/components/Portfolio/Display/EntryDisplay.js";

test("EntryDisplay_RendersRelevantData", () => {
    // Assemble
    const entry = new PortfolioEntry(
        "Test Title",
        "Test Description",
        [PortfolioTechnology.CSharp],
        "TestThumbnail",
        ["TestImages"],
        ["Test.com"]
    );
    const expectedImagePath = `images/${entry.thumbnail}`;

    // Act
    render(<EntryDisplay entry={entry} />);

    // Assert
    expect(screen.getByText(entry.title)).toBeInTheDocument();
    
    expect(screen.getByRole("img")).toBeInTheDocument();
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", expectedImagePath);

    expect(screen.getByText(PortfolioTechnology.CSharp)).toBeInTheDocument();
});