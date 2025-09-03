import type { DataVerifier } from "../common/DataVerifier.js";
import type { OrganizationSchema } from "./schemas/OrganizationSchema.js";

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