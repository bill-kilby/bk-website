import type { DataVerifier } from "../common/DataVerifier.js";
import type { Organization } from "../contracts/Organization.js";
import { OrganizationType } from "../contracts/OrganizationType.js";
import type { WorkExperienceSchema } from "./schemas/WorkExperienceSchema.js";

export class WorkExperienceVerifier implements DataVerifier<WorkExperienceSchema>{
    private organizations: Organization[];
    private validOrgTypes: OrganizationType[] = [
        OrganizationType.Company
    ]

    public verify(value: WorkExperienceSchema): boolean {
        let organization = this.organizations.find(v => v.name === value.company);

        if(organization === undefined) return false;
        if(!this.validOrganizationType(organization.organizationType)) return false;

        return true;
    }

    private validOrganizationType(orgType: OrganizationType){
        return this.validOrgTypes.some(v => v === orgType);
    } 

    constructor(organizations: Organization[]){
        this.organizations = organizations;
    }
}