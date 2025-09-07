import type { EducationModuleSchema } from "./EducationModuleSchema.js";

export class EducationSchema{
    public readonly fromDate : string;
    public readonly toDate : string;
    public readonly school : string;
    public readonly overallGrade : string | undefined;
    public readonly modules : EducationModuleSchema[];

    public constructor(
        fromDate : string,
        toDate : string,
        school : string,
        overallGrade : string | undefined,
        modules : EducationModuleSchema[]
    ){
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.school = school;
        this.overallGrade = overallGrade;
        this.modules = modules;
    }
}