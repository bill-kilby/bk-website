import { render, screen } from "@testing-library/react";
import { PortfolioEntry } from "../../../../../src/data/contracts/PortfolioEntry.js";
import { PortfolioTag } from "../../../../../src/data/contracts/PortfolioTag.js";
import PortfolioRow from "../../../../../src/lib/components/Portfolio/Display/PortfolioRow.js";

test("PortfolioRow_RendersAnEntry_ForEveryPortfolioEntry", () => {
    // Assemble
    const entry = new PortfolioEntry(
        "Test Title",
        "Test Description",
        [PortfolioTag.CSharp],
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
    render(<PortfolioRow entries={entries} year="TestYear" />);

    // Assert
    const renderedEntries = screen.getAllByText(entry.title);
    expect(renderedEntries.length).toBe(3);
});