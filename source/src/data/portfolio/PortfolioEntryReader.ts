import type { DataReader } from "../common/DataReader.js";
import { PortfolioEntry } from "../contracts/PortfolioEntry.js";
import type { PortfolioTechnology } from "../contracts/PortfolioTechnology.js";
import { PortfolioEntryVerifier } from "./PortfolioEntryVerifier.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryReader implements DataReader<PortfolioEntry>{
    private verifier = new PortfolioEntryVerifier();

    public async read(path: string): Promise<PortfolioEntry> {
        const schema = await this.readJson(path);
        const isValid = this.verifier.verify(schema);
        
        if (!isValid) throw new Error(`Invalid schema: ${JSON.stringify(schema)}.`);

        return new PortfolioEntry(
            schema.title,
            schema.description,
            this.toDomain(schema.technologies),
            schema.thumbnail,
            schema.images
        );
    }

    private toDomain(techs: string[]) : PortfolioTechnology[] {
        return techs.map(v => v as PortfolioTechnology);
    }

    private async readJson(path: string): Promise<PortfolioEntrySchema> {
        const result = await fetch(path);
        const json = await result.text();
        const schema: PortfolioEntrySchema = JSON.parse(json);
        return schema;
    }
}