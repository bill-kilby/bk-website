import type { DataReader } from "../common/DataReader.js";
import { Education } from "../contracts/Education.js";
import { EducationModule } from "../contracts/EducationModule.js";
import type { EducationModuleSchema } from "./schemas/EducationModuleSchema.js";
import type { EducationSchema } from "./schemas/EducationSchema.js";

export class EducationReader implements DataReader<Education>{

    public async read(path: string): Promise<Education> {
        const schema = await this.readJson(path);

        return new Education(
            new Date(schema.fromDate),
            new Date(schema.toDate),
            schema.school,
            schema.overallGrade,
            this.toDomain(schema.modules)
        );
    }

    private toDomain(highlights: EducationModuleSchema[]) : EducationModule[] {
        return highlights.map(x => 
            new EducationModule(
                x.title,
                x.grade,
            )
        );
    }
    
    private async readJson(path: string): Promise<EducationSchema> {
        const result = await fetch(path);
        const json = await result.text();
        const schema: EducationSchema = JSON.parse(json);
        return schema;
    }
}