import type { OrganizationSchema } from "../../../src/data/organizations/schemas/OrganizationSchema.js";
import { getEntriesInFolder } from "../helpers/entryGatherer.js";
import { OrganizationVerifier } from "../helpers/verifiers/OrganizationVerifier.js";

const entries = await getEntriesInFolder<OrganizationSchema>("organizations/");
const verifier = new OrganizationVerifier();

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