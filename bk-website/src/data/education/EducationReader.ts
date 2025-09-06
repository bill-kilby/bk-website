import type { DataReader } from "../common/DataReader.js";
import type { Education } from "../contracts/Education.js";
import type { Organization } from "../contracts/Organization.js";
import { EducationVerifier } from "./EducationVerifier.js";

export class EducationReader implements DataReader<Education>{
    private readonly verifier : EducationVerifier;

    read(path: string): Promise<Education> {
        throw new Error("Method not implemented.");
    }
        
    constructor(organizations: Organization[]){
        this.verifier = new EducationVerifier(organizations);
    }
}