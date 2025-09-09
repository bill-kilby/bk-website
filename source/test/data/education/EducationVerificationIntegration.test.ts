import type { EducationSchema } from "../../../src/data/education/schemas/EducationSchema.js";
import { getEntriesInFolder } from "../helpers/entryGatherer.js";
import { getOrganizations } from "../helpers/testOrganizationLoad.js";
import { EducationVerifier } from "../helpers/verifiers/EducationVerifier.js";

const entries = await getEntriesInFolder<EducationSchema>("education/");
const orgs = await getOrganizations();
console.log(orgs[0]);
console.log(orgs[1]);
const verifier = new EducationVerifier(orgs);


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