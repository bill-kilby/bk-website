import { Organization } from "../../../src/data/contracts/Organization.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { EducationVerifier } from "../../../src/data/education/EducationVerifier.js";
import { EducationSchema } from "../../../src/data/education/schemas/EducationSchema.js";

test("Verify_GivenValidData_ReturnsTrue", () => {
    // Assemble
    let verifier = new EducationVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.University)
        ]
    );
    let input = new EducationSchema(
        "2025-01-01",
        "2025-01-01",
        "ValidOrganization",
        "ValidGrade",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(true);
});

test("Verify_GivenProvidedOrganization_IsUnknown_ReturnsFalse", () => {
    // Assemble
    let verifier = new EducationVerifier([]);
    let input = new EducationSchema(
        "2025-01-01",
        "2025-01-01",
        "InvalidOrganization",
        "InvalidGrade",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidFromDate_ReturnsFalse", () => {
    // Assemble
    let verifier = new EducationVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.Company)
        ]
    );
    let input = new EducationSchema(
        "invalid",
        "2025-01-01",
        "ValidOrganization",
        "ValidGrade",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidToDate_ReturnsFalse", () => {
    // Assemble
    let verifier = new EducationVerifier(
        [
            new Organization("ValidOrganization", OrganizationLocation.London, OrganizationType.Company)
        ]
    );
    let input = new EducationSchema(
        "2025-01-01",
        "invalid",
        "ValidOrganization",
        "ValidGrade",
        []
    );

    // Act
    let result = verifier.verify(input);

    // Assert
    expect(result).toBe(false);
});

const orgTypes = Object.values(OrganizationType);
const validOrgTypes = [OrganizationType.SixthForm, OrganizationType.University];
const invalidOrgTypes = orgTypes.filter(orgType => !validOrgTypes.includes(orgType));

test.each(invalidOrgTypes)(
    "Verify_GivenProvidedOrganization_HasInvalidOrganizationType_%s_ReturnFalse",
    (orgType) => {
        // Assemble
        let verifier = new EducationVerifier(
            [
                new Organization("InvalidOrganization", OrganizationLocation.London, orgType)
            ]
        );

        let input = new EducationSchema(
            "2025-01-01",
            "invalid",
            "InvalidOrganization",
            "ValidGrade",
            []
        );

        // Act
        let result = verifier.verify(input);

        // Assert
        expect(result).toBe(false);
    }
);