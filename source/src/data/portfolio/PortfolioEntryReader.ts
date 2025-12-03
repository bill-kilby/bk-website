import type { DataReader } from "../common/DataReader.js";
import { PortfolioEntry } from "../contracts/PortfolioEntry.js";
import type { PortfolioTag } from "../contracts/PortfolioTag.js";
import type { PortfolioEntrySchema } from "./schemas/PortfolioEntrySchema.js";

export class PortfolioEntryReader implements DataReader<PortfolioEntry>{
    public read(json: string): PortfolioEntry {
        const schema = this.readJson(json);

        return new PortfolioEntry(
            schema.title,
            schema.description,
            this.toDomain(schema.tags),
            schema.thumbnail,
            schema.images,
            schema.links
        );
    }

    private toDomain(tags: string[]) : PortfolioTag[] {
        return tags.map(v => v as PortfolioTag);
    }

    private readJson(json: string): PortfolioEntrySchema {
        const schema: PortfolioEntrySchema = JSON.parse(json);
        return schema;
    }
}