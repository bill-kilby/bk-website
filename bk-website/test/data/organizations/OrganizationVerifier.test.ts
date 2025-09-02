import { OrganizationSchema } from "../../../src/data/organizations/OrganizationSchema.js";
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

const verifier = new OrganizationVerifier();

test("Verify_GivenValidData_ReturnsTrue", () => {
    // Assemble
    let input = new OrganizationSchema("test-company", "England", "Company");

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(true);
});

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