import type { DataReader } from "../common/DataReader.js";
import { PortfolioEntry } from "../contracts/PortfolioEntry.js";
import type { PortfolioTechnology } from "../contracts/PortfolioTechnology.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryReader implements DataReader<PortfolioEntry>{
    public read(json: string): PortfolioEntry {
        const schema = this.readJson(json);

        return new PortfolioEntry(
            schema.title,
            schema.description,
            this.toDomain(schema.technologies),
            schema.thumbnail,
            schema.images,
            schema.links
        );
    }

    private toDomain(techs: string[]) : PortfolioTechnology[] {
        return techs.map(v => v as PortfolioTechnology);
    }

    private readJson(json: string): PortfolioEntrySchema {
        const schema: PortfolioEntrySchema = JSON.parse(json);
        return schema;
    }
}