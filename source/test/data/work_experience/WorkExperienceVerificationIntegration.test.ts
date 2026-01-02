import type { WorkExperienceSchema } from "../../../src/data/work_experience/schemas/WorkExperienceSchema.js";
import { getEntriesInFolder } from "../helpers/entryGatherer.js";
import { getOrganizations } from "../helpers/testOrganizationLoader.js";
import { WorkExperienceVerifier } from "../helpers/verifiers/WorkExperienceVerifier.js";

const entries = await getEntriesInFolder<WorkExperienceSchema>("work_experience");
const orgs = await getOrganizations();
const verifier = new WorkExperienceVerifier(orgs);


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