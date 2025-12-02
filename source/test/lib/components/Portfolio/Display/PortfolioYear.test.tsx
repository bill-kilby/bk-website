import { render, screen } from "@testing-library/react";
import { PortfolioEntry } from "../../../../../src/data/contracts/PortfolioEntry.js";
import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import PortfolioYear from "../../../../../src/lib/components/Portfolio/Display/PortfolioYear.js";

test("PortfolioYear_RendersYear_AndEntries", () => {
    // Assemble
    const year = "testYear";
    const entry = new PortfolioEntry(
        "Test Title",
        "Test Description",
        [PortfolioTechnology.CSharp],
        "TestThumbnail",
        ["TestImages"],
        ["Test.com"]
    );
    const entries = [
        entry,
        entry,
        entry
    ]

    // Act
    render(<PortfolioYear year={year} entries={entries} />);

    // Assert
    const renderedYear = screen.getByText(year);
    expect(renderedYear).not.toBeNull

    const renderedEntries = screen.getAllByText(entry.title);
    expect(renderedEntries.length).toBe(3);
});