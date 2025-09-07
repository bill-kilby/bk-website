import { Organization } from "../../../src/data/contracts/Organization.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { WorkExperienceSchema } from "../../../src/data/work_experience/schemas/WorkExperienceSchema.js";
import { WorkExperienceVerifier } from "../../../src/data/work_experience/WorkExperienceVerifier.js";

test("Verify_GivenValidData_ReturnsTrue", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.Company)
        ]
    );
    let input = new WorkExperienceSchema(
        "2025-01-01",
        "2025-01-01",
        "ValidOrganization",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(true);
});

test("Verify_GivenProvidedOrganization_IsUnknown_ReturnsFalse", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier([]);
    let input = new WorkExperienceSchema(
        "2025-01-01",
        "2025-01-01",
        "UnknownOrganization",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidFromDate_ReturnsFalse", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.Company)
        ]
    );
    let input = new WorkExperienceSchema(
        "invalid",
        "2025-01-01",
        "ValidOrganization",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidToDate_ReturnsFalse", () => {
    // Assemble
    let verifier = new WorkExperienceVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.Company)
        ]
    );
    let input = new WorkExperienceSchema(
        "2025-01-01",
        "invalid",
        "ValidOrganization",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

const orgTypes = Object.values(OrganizationType);
const validOrgTypes = [OrganizationType.Company];
const invalidOrgTypes = orgTypes.filter(orgType => !validOrgTypes.includes(orgType));

test.each(invalidOrgTypes)(
    "Verify_GivenProvidedOrganization_HasInvalidOrganizationType_%s_ReturnFalse",
    (orgType) => {
        // Assemble
        let verifier = new WorkExperienceVerifier(
            [
                new Organization("InvalidOrganization", OrganizationLocation.London, orgType)
            ]
        );

        let input = new WorkExperienceSchema(
            "2025-01-01",
            "2025-01-01",
            "InvalidOrganization",
            []
        );

        // Act
        let result = verifier.verify(input);

        // Assert
        expect(result).toBe(false);
    }
);