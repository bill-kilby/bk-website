import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { test, vi } from "vitest";
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

const response = JSON.stringify({
    name: "TestCompany",
    location: "United Kingdom",
    organizationType: "Company",
    })

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new OrganizationReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(OrganizationVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("TestCompany");
    expect(result.location).toBe(OrganizationLocation.UnitedKingdom);
    expect(result.organizationType).toBe(OrganizationType.Company);

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(OrganizationVerifier.prototype, 'verify').mockReturnValue(false);

    // Act + Assert
    await expect(reader.read("mock")).rejects.toThrow();

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();

    // Act + Assert
    await expect(reader.read("invalidPath")).rejects.toThrow();
});