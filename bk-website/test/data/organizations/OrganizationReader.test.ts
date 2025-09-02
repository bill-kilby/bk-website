import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { test, vi } from "vitest";

vi.mock('fs/promises', async () => {
  const actual: any = await vi.importActual('fs/promises');
  return {
    ...actual,
    readFile: vi.fn(),
  };
});

vi.mock('../../../src/data/organizations/OrganizationVerifier.js', async () => {
  const actual: any = await vi.importActual('../../../src/data/organizations/OrganizationVerifier.js');
  return {
    ...actual,
    OrganizationVerifier: vi.fn().mockImplementation(() => ({
      verify: vi.fn(),
    })),
  }
});

import { readFile } from 'fs/promises'; 
import { OrganizationVerifier } from "../../../src/data/organizations/OrganizationVerifier.js";

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new OrganizationReader();

    (readFile as any).mockResolvedValue(
      '{"name":"TestCompany","location":"United Kingdom","organizationType":"Company"}'
    );
    
    const verifier = new OrganizationVerifier();
    (verifier.verify as any).mockReturnValue(true);

    // Act
    var result = reader.read("mockPath")

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("TestCompany");
    expect(result.location).toBe(OrganizationLocation.UnitedKingdom);
    expect(result.location).toBe(OrganizationType.Company);
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();

    (readFile as any).mockResolvedValue("mock-data");
    
    const verifier = new OrganizationVerifier();
    (verifier.verify as any).mockReturnValue(false);

    // Act + Assert
    await expect(reader.read("mockPath")).rejects.toThrow();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();

    (readFile as any).mockResolvedValue(new Error());

    // Act + Assert
    await expect(reader.read("mockPath")).rejects.toThrow();
});