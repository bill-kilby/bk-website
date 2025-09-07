import { WorkExperienceHighlight } from "./WorkExperienceHighlight.js";

export class WorkExperience{
    public readonly fromDate: Date;
    public readonly toDate: Date;
    public readonly company: string;
    public readonly highlights: WorkExperienceHighlight[];

    constructor(fromDate: Date, toDate: Date, company: string, highlights: WorkExperienceHighlight[]){
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.company = company;
        this.highlights = highlights;
    }
}