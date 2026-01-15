import { render, screen } from "@testing-library/react";
import EntryExpandImages from "../../../../../../src/lib/components/Portfolio/Expand/EntryExpandComponents/EntryExpandImages.js";

test("EntryExpandImages_ContainsExpectedImages", () => {
    // Assemble
    const images = [
        "test_image.png",
        "test_image.png",
        "test_image.png"
    ];
    const title = "TestTitle";

    // Act
    render(<EntryExpandImages images={images} title={title} />);

    // Assert
    const renderedImages = screen.getAllByRole("img");
    expect(renderedImages.length).toBe(3);
    
    expect(renderedImages[0]).toHaveAttribute("src", `images/${images[0]}`);
    expect(renderedImages[0]).toHaveAttribute("alt", `${title} Expanded Image 1`);

    expect(renderedImages[1]).toHaveAttribute("src", `images/${images[1]}`);
    expect(renderedImages[1]).toHaveAttribute("alt", `${title} Expanded Image 2`);

    expect(renderedImages[2]).toHaveAttribute("src", `images/${images[2]}`);
    expect(renderedImages[2]).toHaveAttribute("alt", `${title} Expanded Image 3`);
});