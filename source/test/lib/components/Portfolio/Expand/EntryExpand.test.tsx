import { render, screen } from "@testing-library/react";
import { PortfolioEntry } from "../../../../../src/data/contracts/PortfolioEntry.js";
import { PortfolioTechnology } from "../../../../../src/data/contracts/PortfolioTechnology.js";
import EntryExpand from "../../../../../src/lib/components/Portfolio/Expand/EntryExpand.js";

test("EntryExpand_RendersAllRelevantComponents", () => {
    // Assemble
    const entry = new PortfolioEntry(
        "TestTitle",
        "TestDescription",
        [PortfolioTechnology.CSharp],
        "exemplar_image.png",
        ["exemplar_image.png"],
        ["https://www.google.com/"]
    );

    // Act
    render(<EntryExpand entry={entry} />)

    // Assert
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(1);
    expect(images[0]).toHaveAttribute("src", `images/${entry.images[0]}`);
    
    const title = screen.getByText(entry.title);
    expect(title).not.toBeNull();

    const description = screen.getByText(entry.description);
    expect(description).not.toBeNull();

    const links = screen.getAllByRole("link");
    expect(links.length).toBe(1);
    expect(links[0]).toHaveAttribute("href", entry.links[0]);

    const tags = screen.getAllByText(PortfolioTechnology.CSharp);
    expect(tags).toHaveLength(1);
});