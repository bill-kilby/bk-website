import type { DataVerifier } from "../common/DataVerifier.js";
import type { OrganizationSchema } from "./OrganizationSchema.js";

export class OrganizationVerifier implements DataVerifier<OrganizationSchema>{
    verify(path: OrganizationSchema): boolean {
        throw new Error("Method not implemented.");
    }
}