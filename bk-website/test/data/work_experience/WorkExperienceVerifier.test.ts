import { Organization } from "../../../src/data/contracts/Organization.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { WorkExperienceSchema } from "../../../src/data/work_experience/schemas/WorkExperienceSchema.js";
import { WorkExperienceVerifier } from "../../../src/data/work_experience/WorkExperienceVerifier.js";

test("Verify_GivenValidData_ReturnsTrue", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier(
        [
            new Organization("ValidCompany", OrganizationLocation.London, OrganizationType.University)
        ]
    );
    let input = new WorkExperienceSchema(
        "2025-01-01T00:00:00.000Z",
        "2025-01-01T00:00:00.000Z",
        "ValidCompany",
        [])

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(true);
});

test("Verify_GivenProvidedCompany_IsIknown_ReturnsFalse", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier([]);
    let input = new WorkExperienceSchema(
        "2025-01-01T00:00:00.000Z",
        "2025-01-01T00:00:00.000Z",
        "UnknownCompany",
        [])

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

const orgTypes = Object.values(OrganizationType);
const validOrgTypes = [OrganizationType.SixthForm, OrganizationType.University];
const invalidOrgTypes = orgTypes.filter(orgType => !validOrgTypes.includes(orgType));

test.each(invalidOrgTypes)(
    "Verify_GivenProvidedCompany_HasInvalidOrganizationType_ReturnFalse",
    (orgType) => {
        // Assemble
        let verifier = new WorkExperienceVerifier(
            [
                new Organization("InvalidOrganization", OrganizationLocation.London, orgType)
            ]
        );
        
        let input = new WorkExperienceSchema(
            "2025-01-01T00:00:00.000Z",
            "2025-01-01T00:00:00.000Z",
            "UnknownCompany",
            [])

        // Act
        let result = verifier.verify(input);

        // Assert
        expect(result).toBe(false);
    }
);