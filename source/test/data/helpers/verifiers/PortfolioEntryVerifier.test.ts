import { PortfolioTechnology } from "../../../../src/data/contracts/PortfolioTechnology.js";
import { PortfolioEntryVerifier } from "./PortfolioEntryVerifier.js";
import { PortfolioEntrySchema } from "../../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";

const verifier = new PortfolioEntryVerifier();

const techs: string[] = [];
for (const tech of Object.values(PortfolioTechnology)) {
    techs.push(tech);
}

test.each(techs)(
    "Verify_GivenValidData_ReturnsTrue_ForTech%s",
    async (tech) => {
        // Assemble
        let input = new PortfolioEntrySchema(
            "TestTitle",
            "TestDescription",
            [tech],
            "exemplar_image.png",
            ["exemplar_image.png"],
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
        "exemplar_image.png",
        ["InvalidImage"],
        ["https://www.google.com"]
    )

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidTechnology_ReturnsFalse", async () => {
    // Assemble
    let input = new PortfolioEntrySchema(
        "TestTitle",
        "TestDescription",
        ["InvalidTechnology"],
        "exemplar_image.png",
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
        "exemplar_image.png",
        [
            "exemplar_image.png",
            "exemplar_image.png",
            "exemplar_image.png",
            "exemplar_image.png"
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
        "exemplar_image.png",
        [],
        ["some.invalid.link"]
    )

    // Act
    let result = await verifier.verify(input);

    // Assert
    expect(result).toBe(false);
})