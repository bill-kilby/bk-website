export class EducationModuleSchema{
    public readonly title : string;
    public readonly grade : string | undefined;

    public constructor(title : string, grade : string | undefined){
        this.title = title;
        this.grade = grade;
    }
}