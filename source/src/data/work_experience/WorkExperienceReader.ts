import type { DataReader } from "../common/DataReader.js";
import type { Organization } from "../contracts/Organization.js";
import { WorkExperience } from "../contracts/WorkExperience.js";
import { WorkExperienceHighlight } from "../contracts/WorkExperienceHighlight.js";
import type { WorkExperienceHighlightSchema } from "./schemas/WorkExperienceHighlightSchema.js";
import { WorkExperienceSchema } from "./schemas/WorkExperienceSchema.js";
import { WorkExperienceVerifier } from "./WorkExperienceVerifier.js";

export class WorkExperienceReader implements DataReader<WorkExperience>{
    private readonly verifier : WorkExperienceVerifier;

    constructor(organizations: Organization[]){
        this.verifier = new WorkExperienceVerifier(organizations);
    }

    public async read(path: string): Promise<WorkExperience> {
        const schema = await this.readJson(path);
        const isValid = this.verifier.verify(schema);
        
        if (!isValid) throw new Error(`Invalid schema: ${JSON.stringify(schema)}.`);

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
    
    private async readJson(path: string): Promise<WorkExperienceSchema> {
        const result = await fetch(path);
        const json = await result.text();
        const schema: WorkExperienceSchema = JSON.parse(json);
        return schema;
    }
}