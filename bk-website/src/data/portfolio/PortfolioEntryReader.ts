import type { DataReader } from "../common/DataReader.js";
import type { PortfolioEntry } from "../contracts/PortfolioEntry.js";

export class PortfolioEntryReader implements DataReader<PortfolioEntry>{
    read(path: string): Promise<PortfolioEntry> {
        throw new Error("Method not implemented.");
    }
}