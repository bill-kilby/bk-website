import { PortfolioTag } from "../../../src/data/contracts/PortfolioTag.js";
import { PortfolioEntryReader } from "../../../src/data/portfolio/PortfolioEntryReader.js";

const response = JSON.stringify({
        title: "TestTitle",
        description: "TestDescription",
        tags:[
            "C#"
        ],
        thumbnail: "TestThumbnail",
        images:[
            "TestImagePath"
        ]
    }
);

test("Read_GivenValidData_ReturnsExpectedObject", () => {
    // Assemble
    let reader = new PortfolioEntryReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.title).toBe("TestTitle");
    expect(result.description).toBe("TestDescription");
    expect(result.thumbnail).toBe("TestThumbnail");

    expect(result.tags).not.toBeNull();
    expect(result.tags.length).toBe(1);
    expect(result.tags[0]).toBe(PortfolioTag.CSharp);
    
    expect(result.images).not.toBeNull();
    expect(result.images.length).toBe(1);
    expect(result.images[0]).toBe("TestImagePath");
});

test("Read_GivenInvalidData_ThrowsError", () => {
    // Assemble
    let reader = new PortfolioEntryReader();

    // Act + Assert
    expect(() => reader.read("invalidData")).toThrowError();
});