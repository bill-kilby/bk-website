import { render, screen } from "@testing-library/react";
import EntryExpandDescription from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandDescription.js";

test("EntryExpandDescription_ContainsExpectedDescriptionText", () => {
    // Assemble
    const text = "SomeSuperAwesomeTestText";

    // Act
    render(<EntryExpandDescription description={text} />);

    // Assert
    const renderedText = screen.getByText(text);
    expect(renderedText).not.toBeNull();
});