import type { PortfolioEntrySchema } from "../../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";

export class PortfolioEntryVerifier implements DataVerifier<PortfolioEntrySchema>{
    public verify(value: PortfolioEntrySchema): boolean {

        return false; // TODO: Make sure images exist!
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