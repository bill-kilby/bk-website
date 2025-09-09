import type { OrganizationSchema } from "../../../../src/data/organizations/schemas/OrganizationSchema.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";

export class OrganizationVerifier implements DataVerifier<OrganizationSchema>{
    public verify(value: OrganizationSchema): boolean {
        return this.validLocation(value.location) && this.validOrganizationType(value.organizationType);
    }

    private validLocation(location: string) : boolean {
        switch (location) {
            case "London":
            case "United Kingdom":
            case "Philippines":
                return true;
            default:
                return false;
        }
    }

    private validOrganizationType(organizationType: string) : boolean {
        switch (organizationType) {
            case "Sixth Form":
            case "University":
            case "Company":
                return true;
            default:
                return false;
        }
    }
}