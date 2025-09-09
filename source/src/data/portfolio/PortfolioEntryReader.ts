import type { DataReader } from "../common/DataReader.js";
import { PortfolioEntry } from "../contracts/PortfolioEntry.js";
import type { PortfolioTechnology } from "../contracts/PortfolioTechnology.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryReader implements DataReader<PortfolioEntry>{
    public async read(path: string): Promise<PortfolioEntry> {
        const schema = await this.readJson(path);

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