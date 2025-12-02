import { render, screen } from "@testing-library/react";
import EntryExpandLinks from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandLinks.js";

test("EntryExpandLinks_RendersAllLinks", () => {
    // Assemble
    const links = [
        "https://www.one.com/",
        "https://www.two.com/",
        "https://www.three.com/"
    ];

    // Act
    render(<EntryExpandLinks links={links} />);

    // Assert
    const renderedText = screen.getAllByRole("link");
    expect(renderedText.length).toBe(3);
    expect(renderedText[0]).toHaveAttribute("href", links[0]);
    expect(renderedText[1]).toHaveAttribute("href", links[1]);
    expect(renderedText[2]).toHaveAttribute("href", links[2]);
});