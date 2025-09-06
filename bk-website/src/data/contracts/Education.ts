import type { EducationModule } from "./EducationModule.js";

export class Education{
    public readonly fromDate : Date;
    public readonly toDate : Date;
    public readonly school : string;
    public readonly overallGrade : string | undefined;
    public readonly modules : EducationModule[];

    public constructor(
        fromDate : Date,
        toDate : Date,
        school : string,
        overallGrade : string | undefined,
        modules : EducationModule[]
    ){
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.school = school;
        this.overallGrade = overallGrade;
        this.modules = modules;
    }
}