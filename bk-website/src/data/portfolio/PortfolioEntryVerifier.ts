import type { DataVerifier } from "../common/DataVerifier.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryVerifier implements DataVerifier<PortfolioEntrySchema>{
    public verify(value: PortfolioEntrySchema): boolean {
        return this.verifyTechnologies(value.technologies);
    }

    private verifyTechnologies(technologies: string[]): boolean {
        return technologies.every(technology => this.validTechnology(technology));
    }

    private validTechnology(technology : string) : boolean{
        switch (technology){
            case "C#":
                return true;
            default:
                return false;
        }
    } 
}