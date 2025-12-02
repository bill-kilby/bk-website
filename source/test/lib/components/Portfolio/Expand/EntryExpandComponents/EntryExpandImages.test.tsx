import { render, screen } from "@testing-library/react";
import EntryExpandImages from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandImages.js";

test("EntryExpandImages_ContainsExpectedImages", () => {
    // Assemble
    const images = [
        "test_image.png",
        "test_image.png",
        "test_image.png"
    ]

    // Act
    render(<EntryExpandImages images={images} />);

    // Assert
    const renderedImages = screen.getAllByRole("img");
    expect(renderedImages.length).toBe(3);
    
    expect(renderedImages[0]).toHaveAttribute("src", `images/${images[0]}`);
    expect(renderedImages[1]).toHaveAttribute("src", `images/${images[1]}`);
    expect(renderedImages[2]).toHaveAttribute("src", `images/${images[2]}`);
});