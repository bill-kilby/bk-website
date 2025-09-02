import { readFile } from "fs/promises"; 
import { Organization } from "../contracts/Organization.js";
import { OrganizationVerifier } from "./OrganizationVerifier.js";
import { OrganizationSchema } from "./OrganizationSchema.js";
import type { DataReader } from "../common/DataReader.js";
import type { OrganizationLocation } from '../contracts/OrganizationLocation.js';
import type { OrganizationType } from '../contracts/OrganizationType.js';

export class OrganizationReader implements DataReader<Organization>{
    private verifier = new OrganizationVerifier();

    public async read(path: string): Promise<Organization> {
        const schema = await this.readJson(path);
        const isValid = this.verifier.verify(schema);
        
        if (!isValid) throw new Error(`Invalid schema: name=${schema.name}, location=${schema.location}, type=${schema.organizationType}.`);

        return new Organization(
            schema.name,
            schema.location as OrganizationLocation,
            schema.organizationType as OrganizationType,
        )
    }

    private async readJson(path: string): Promise<OrganizationSchema> {
        const result = await readFile(path, 'utf-8');
        const schema: OrganizationSchema = JSON.parse(result);
        return schema;
    }
}