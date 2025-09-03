import type { WorkExperienceHighlightSchema } from "./WorkExperienceHighlightSchema.js";

export class WorkExperienceSchema{
    public readonly fromDate: string;
    public readonly toDate: string;
    public readonly company: string;
    public readonly highlights: WorkExperienceHighlightSchema[];

    constructor(fromDate: string, toDate: string, company: string, highlights: WorkExperienceHighlightSchema[]){
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.company = company;
        this.highlights = highlights;
    }
}