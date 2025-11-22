import { OrganizationReader } from "../../../src/data/organizations/OrganizationReader.js";
import { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { test } from "vitest";

const response = JSON.stringify({
    name: "TestCompany",
    location: "United Kingdom",
    organizationType: "Company",
    })

test("Read_GivenValidData_ReturnsExpectedObject", () => {
    // Assemble
    let reader = new OrganizationReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.name).toBe("TestCompany");
    expect(result.location).toBe(OrganizationLocation.UnitedKingdom);
    expect(result.organizationType).toBe(OrganizationType.Company);
});

test("Read_GivenInvalidData_ThrowsError", () => {
    // Assemble
    let reader = new OrganizationReader();

    // Act + Assert
    expect(() => reader.read("invalidData")).toThrowError();
});