import { Organization } from "../../../src/data/contracts/Organization.js";
import type { OrganizationLocation } from "../../../src/data/contracts/OrganizationLocation.js";
import type { OrganizationType } from "../../../src/data/contracts/OrganizationType.js";
import { OrganizationSchema } from "../../../src/data/organizations/schemas/OrganizationSchema.js";
import { getEntriesInFolder } from "./entryGatherer.js";

export async function getOrganizations() : Promise<Organization[]> {
    try{
        const path = await getEntriesInFolder<OrganizationSchema>("organizations/");
        return path.map(v => toDomain(v));
    } catch {
        throw new Error("Invalid Organization was present! Please check Organization Integration tests.");
    }
}

function toDomain(schema : OrganizationSchema) : Organization{
    return new Organization(
        schema.name,
        schema.location as OrganizationLocation,
        schema.organizationType as OrganizationType,
    )
}