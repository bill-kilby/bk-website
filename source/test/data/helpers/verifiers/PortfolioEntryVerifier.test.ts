import { PortfolioEntryVerifier } from "./PortfolioEntryVerifier.js";
import { PortfolioEntrySchema } from "../../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";
import { PortfolioTag } from "../../../../src/data/contracts/PortfolioTag.js";

const verifier = new PortfolioEntryVerifier();

const tags: string[] = [];
for (const tag of Object.values(PortfolioTag)) {
    tags.push(tag);
}

test.each(tags)(
    "Verify_GivenValidData_ReturnsTrue_ForTag%s",
    async (tag) => {
        // Assemble
        let input = new PortfolioEntrySchema(
            "TestTitle",
            "TestDescription",
            [tag],
            "exemplar_image.webp",
            ["exemplar_image.webp"],
            ["https://www.google.com"]
        );

        // Act
        let result = await verifier.verify(input)

        // Assert
        expect(result).toBe(true);
    }
);

test("Verify_GivenInvalidThumbnail_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "InvalidThumbnail",
        [],
        ["https://www.google.com"]
    );

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidImages_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "exemplar_image.webp",
        ["InvalidImage"],
        ["https://www.google.com"]
    )

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidTag_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        ["InvalidTag"],
        "exemplar_image.webp",
        [],
        ["https://www.google.com"]
    )

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenMoreThan3Images_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "exemplar_image.webp",
        [
            "exemplar_image.webp",
            "exemplar_image.webp",
            "exemplar_image.webp",
            "exemplar_image.webp"
        ],
        ["https://www.google.com"]
    )

    // Act
    let result = await verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidLink_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "exemplar_image.webp",
        [],
        ["some.invalid.link"]
    )

    // Act
    let result = await verifier.verify(input);

    // Assert
    expect(result).toBe(false);
})

test("Verify_GivenHashtagsInTitle_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "#T#e#s#t#T#i#t#l#e",
        "TestDescription",
        [],
        "exemplar_image.webp",
        ["exemplar_image.webp"],
        ["https://www.google.com"]
    );

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenHashtagsInThumbnail_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "#e#x#e#m#p#l#a#r#_#i#m#a#g#e#.#w#e#b#p",
        ["exemplar_image.webp"],
        ["https://www.google.com"]
    );

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenHashtagsInImages_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        [],
        "exemplar_image.webp",
        ["#e#x#e#m#p#l#a#r#_#i#m#a#g#e#.#w#e#b#p"],
        ["https://www.google.com"]
    );

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});