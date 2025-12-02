import { render, screen } from "@testing-library/react";
import EntryExpandLink from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandLink.js";

test("EntryExpandLink_RendersOnlyHostname_AndLinksToOriginalLink", () => {
    // Assemble
    const link = "https://www.google.com/some_extra_url_stuff";

    // Act
    render(<EntryExpandLink link={link} />);

    // Assert
    const renderedText = screen.getByText("www.google.com");
    expect(renderedText).not.toBeNull();
    expect(renderedText).toHaveAttribute("href", link);
});