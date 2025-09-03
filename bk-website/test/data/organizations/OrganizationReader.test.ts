import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { test, vi } from "vitest";
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new OrganizationReader();

    vi.spyOn(OrganizationVerifier.prototype, 'verify').mockReturnValue(true);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
        new Response(
            JSON.stringify({
            name: "ValidCompany",
            location: "United Kingdom",
            organizationType: "Company",
            }),
            { status: 200 }
        )
    );

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("ValidCompany");
    expect(result.location).toBe(OrganizationLocation.UnitedKingdom);
    expect(result.organizationType).toBe(OrganizationType.Company);

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
        new Response(
            JSON.stringify({
            name: "ValidCompany",
            location: "United Kingdom",
            organizationType: "Company",
            }),
            { status: 200 }
        )
    );

    const verifier = new OrganizationVerifier();
    (verifier.verify as any).mockReturnValue(false);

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