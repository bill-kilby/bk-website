import type { DataVerifier } from "../common/DataVerifier.js";
import type { Organization } from "../contracts/Organization.js";
import type { EducationSchema } from "./schemas/EducationSchema.js";

export class EducationVerifier implements DataVerifier<EducationSchema>{
    private organizations: Organization[];
    
    verify(value: EducationSchema): boolean {
        throw new Error("Method not implemented.");
    }
    
    constructor(organizations: Organization[]){
        this.organizations = organizations;
    }
}