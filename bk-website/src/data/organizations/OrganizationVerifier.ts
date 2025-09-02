import type { DataVerifier } from "../common/DataVerifier.js";
import type { OrganizationSchema } from "./OrganizationSchema.js";

export class OrganizationVerifier implements DataVerifier<OrganizationSchema>{
    verify(value: OrganizationSchema): boolean {
        return this.validLocation(value.location) && this.validOrganizationType(value.organizationType);
    }

    validLocation(location: string) : boolean {
        switch (location) {
            case "England":
                return true;
            default:
                return false;
        }
    }

    validOrganizationType(organizationType: string) : boolean {
        switch (organizationType) {
            case "Company":
                return true;
            default:
                return false;
        }
    }
}