import type { Organization } from "../../../../src/data/contracts/Organization.js";
import { OrganizationType } from "../../../../src/data/contracts/OrganizationType.js";
import type { WorkExperienceSchema } from "../../../../src/data/work_experience/schemas/WorkExperienceSchema.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";

export class WorkExperienceVerifier implements DataVerifier<WorkExperienceSchema>{
    private organizations: Organization[];
    private validOrgTypes: OrganizationType[] = [
        OrganizationType.Company
    ]

    public verify(value: WorkExperienceSchema): boolean {
        let organization = this.organizations.find(v => v.name === value.company);

        if(organization === undefined)
        {
            console.error(`Organization does not exist: ${value.company}.`);
            return false;
        }
        
        if (!this.validOrganizationType(organization.organizationType))
        {
            console.error(`Organization type does not exist, or is invalid: ${organization.organizationType}`);
            return false;
        }

        if(!this.validDate(value.fromDate))
        {
            console.error(`From date is not in the correct format (YYYY-MM-DD): ${value.fromDate}`);
            return false;
        }

        if(!this.validDate(value.toDate))
        {
            console.error(`To date is not in the correct format (YYYY-MM-DD): ${value.toDate}`);
            return false;
        }

        return true;
    }

    private validDate(date: string): boolean {
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        return regex.test(date);
    }

    private validOrganizationType(orgType: OrganizationType) : boolean {
        return this.validOrgTypes.some(v => v === orgType);
    } 

    constructor(organizations: Organization[]){
        this.organizations = organizations;
    }
}