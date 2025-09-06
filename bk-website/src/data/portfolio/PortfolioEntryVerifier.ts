import type { DataVerifier } from "../common/DataVerifier.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryVerifier implements DataVerifier<PortfolioEntrySchema>{
    verify(value: PortfolioEntrySchema): boolean {
        throw new Error("Method not implemented.");
    }
}