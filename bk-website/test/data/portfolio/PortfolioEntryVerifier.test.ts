import { PortfolioTechnology } from "../../../src/data/contracts/PortfolioTechnology.js";
import { PortfolioEntryVerifier } from "../../../src/data/portfolio/PortfolioEntryVerifier.js";
import { PortfolioEntrySchema } from "../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";

const verifier = new PortfolioEntryVerifier();

const techs: string[] = [];
for (const tech of Object.values(PortfolioTechnology)) {
    techs.push(tech);
}

test.each(techs)(
    "Verify_GivenValidData_ReturnsTrue_ForTech%s",
    (tech) => {
        // Assemble
        let input = new PortfolioEntrySchema(
            "TestTitle",
            "TestDescription",
            [tech],
            "TestThumbnailPath",
            []
        )

        // Act
        let result = verifier.verify(input)

        // Assert
        expect(result).toBe(true);
    }
);

test("Verify_GivenInvalidTechnology_ReturnsFalse", () => {
    // Assemble
        let input = new PortfolioEntrySchema(
            "TestTitle",
            "TestDescription",
            ["InvalidTechnology"],
            "TestThumbnailPath",
            []
        )

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});