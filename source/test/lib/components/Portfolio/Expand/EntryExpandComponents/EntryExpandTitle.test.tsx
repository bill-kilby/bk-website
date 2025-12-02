import { render, screen } from "@testing-library/react";
import EntryExpandTitle from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandTitle.js";

test("EntryExpandDescription_ContainsExpectedDescriptionText", () => {
    // Assemble
    const title = "SomeSuperAwesomeTitle";

    // Act
    render(<EntryExpandTitle title={title} />);

    // Assert
    const renderedText = screen.getByText(title);
    expect(renderedText).not.toBeNull();
});