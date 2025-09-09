import { BlogSchema } from "../../../src/data/blogs/schemas/BlogSchema.js";
import { getEntriesInFolder } from "../helpers/entryGatherer.js";
import { BlogVerifier } from "../helpers/verifiers/BlogVerifier.js";

const entries = await getEntriesInFolder<BlogSchema>("blogs/");
const verifier = new BlogVerifier();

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