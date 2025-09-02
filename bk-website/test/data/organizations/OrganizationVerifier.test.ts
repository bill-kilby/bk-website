import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { OrganizationSchema } from "../../../src/data/organizations/OrganizationSchema.js";
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

const verifier = new OrganizationVerifier();

const combinations: [string, string][] = [];
for (const loc in Object.values(OrganizationLocation)){
    for (const org in Object.values(OrganizationType)){
        combinations.push([org, loc]);
    }
}

test.each(combinations)(
    "Verify_GivenValidData_ReturnsTrue_ForAllCombinations",
    (loc, org) => {
        // Assemble
        let input = new OrganizationSchema("test-company", loc, org);

        // Act
        let result = verifier.verify(input)

        // Assert
        expect(result).toBe(true);
    }
);

test("Verify_GivenInvalidLocation_ReturnsFalse", () => {
    // Assemble
    let input = new OrganizationSchema("test-company", "InvalidLocation", "Company");

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});

test("Verify_GivenInvalidType_ReturnsFalse", () => {
    // Assemble
    let input = new OrganizationSchema("test-company", "England", "InvalidCompany");

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(false);
});