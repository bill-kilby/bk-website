import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { test, vi } from "vitest";
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

const examplar = "test/data/examplars/organization.json";

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new OrganizationReader();

    vi.spyOn(OrganizationVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read(examplar)

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("ValidCompany");
    expect(result.location).toBe(OrganizationLocation.UnitedKingdom);
    expect(result.organizationType).toBe(OrganizationType.Company);
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();

    const verifier = new OrganizationVerifier();
    (verifier.verify as any).mockReturnValue(false);

    // Act + Assert
    await expect(reader.read(examplar)).rejects.toThrow();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();

    // Act + Assert
    await expect(reader.read(examplar)).rejects.toThrow();
});