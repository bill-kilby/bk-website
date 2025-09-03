import type { DataVerifier } from "../common/DataVerifier.js";
import type { Organization } from "../contracts/Organization.js";
import type { WorkExperienceSchema } from "./schemas/WorkExperienceSchema.js";

export class WorkExperienceVerifier implements DataVerifier<WorkExperienceSchema>{
    private organizations: Organization[];
    
    verify(value: WorkExperienceSchema): boolean {
        throw new Error("Method not implemented.");
    }

    constructor(organizations: Organization[]){
        this.organizations = organizations;
    }
}