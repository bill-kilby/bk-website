import type { PortfolioEntrySchema } from "../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";
import { getEntriesInFolder } from "../helpers/entryGatherer.js";
import { PortfolioEntryVerifier } from "../helpers/verifiers/PortfolioEntryVerifier.js";

const entries = await getEntriesInFolder<PortfolioEntrySchema>("portfolio/");
const verifier = new PortfolioEntryVerifier();

test("EnsureExemplarExists", () => {
    expect(entries).not.toBeNull();
    expect(entries.length).toBeGreaterThan(0);
});

test.each(entries)(
    "Verify_ValidEntry_ForEntry_%s",
    async (entry) => {
        // Assemble

        // Act
        let result = await verifier.verify(entry)

        // Assert
        expect(result).toBe(true);
    }
);