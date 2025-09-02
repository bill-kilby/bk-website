import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import * as fs from 'fs/promises';
import { test, vi } from "vitest";

vi.mock('fs/promises', async () => {
  const actual: any = await vi.importActual('fs/promises');
  return {
    ...actual,
    readFile: vi.fn(),
  };
});

const mockReadFile = fs.readFile as unknown as ReturnType<typeof vi.fn>;

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new OrganizationReader();
    
    mockReadFile.mockResolvedValue('{"name":"TestCompany","location":"England","organizationType":"Company"}');

    // Act
    var result = reader.readData("mockPath")

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("TestCompany");
    expect(result.location).toBe(OrganizationLocation.England);
    expect(result.location).toBe(OrganizationType.Company);
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();
    
    mockReadFile.mockResolvedValue('{"name":"TestCompany","location":"InvalidLocation","organizationType":"Company"}');

    // Act + Assert
    await expect(reader.readData("mockPath")).rejects.toThrow();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new OrganizationReader();
    
    mockReadFile.mockResolvedValue('{"name":"TestCompany","location":"InvalidLocation","organizationType":"Company"}');

    // Act + Assert
    await expect(reader.readData("mockPath")).rejects.toThrow();
});