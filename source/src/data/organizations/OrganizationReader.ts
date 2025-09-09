import { Organization } from "../contracts/Organization.js";
import { OrganizationSchema } from "./schemas/OrganizationSchema.js";
import type { DataReader } from "../common/DataReader.js";
import type { OrganizationLocation } from '../contracts/OrganizationLocation.js';
import type { OrganizationType } from '../contracts/OrganizationType.js';

export class OrganizationReader implements DataReader<Organization>{
    public async read(path: string): Promise<Organization> {
        const schema = await this.readJson(path);

        return new Organization(
            schema.name,
            schema.location as OrganizationLocation,
            schema.organizationType as OrganizationType,
        )
    }

    private async readJson(path: string): Promise<OrganizationSchema> {
        const result = await fetch(path);
        const json = await result.text();
        const schema: OrganizationSchema = JSON.parse(json);
        return schema;
    }
}