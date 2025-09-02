import type { DataReader } from "../common/DataReader.js";
import type { Organization } from "../contracts/Organization.js";

export class OrganizationReader implements DataReader<Organization>{
    readData(path: string): Organization {
        throw new Error("Method not implemented.");
    }
}