import { Organization } from "../contracts/Organization.js";
import { OrganizationSchema } from "./schemas/OrganizationSchema.js";
import type { DataReader } from "../common/DataReader.js";
import type { OrganizationLocation } from '../contracts/OrganizationLocation.js';
import type { OrganizationType } from '../contracts/OrganizationType.js';

export class OrganizationReader implements DataReader<Organization>{
    public read(json: string): Organization {
        const schema = this.readJson(json);

        return new Organization(
            schema.name,
            schema.location as OrganizationLocation,
            schema.organizationType as OrganizationType,
        )
    }

    private readJson(json: string): OrganizationSchema {
        const schema: OrganizationSchema = JSON.parse(json);
        return schema;
    }
}