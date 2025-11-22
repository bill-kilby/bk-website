import type { DataReader } from "../common/DataReader.js";
import { WorkExperience } from "../contracts/WorkExperience.js";
import { WorkExperienceHighlight } from "../contracts/WorkExperienceHighlight.js";
import type { WorkExperienceHighlightSchema } from "./schemas/WorkExperienceHighlightSchema.js";
import { WorkExperienceSchema } from "./schemas/WorkExperienceSchema.js";

export class WorkExperienceReader implements DataReader<WorkExperience>{
    public read(json: string): WorkExperience {
        const schema = this.readJson(json);

        return new WorkExperience(
            new Date(schema.fromDate),
            new Date(schema.toDate),
            schema.company,
            this.toDomain(schema.highlights)
        )
    }

    private toDomain(highlights: WorkExperienceHighlightSchema[]) : WorkExperienceHighlight[] {
        return highlights.map(x => 
            new WorkExperienceHighlight(
                x.title,
                x.description
            )
        );
    }
    
    private readJson(json: string): WorkExperienceSchema {
        const schema: WorkExperienceSchema = JSON.parse(json);
        return schema;
    }
}