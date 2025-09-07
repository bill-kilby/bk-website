export class OrganizationSchema{
    public readonly name: string;
    public readonly location: string;
    public readonly organizationType: string;

    constructor(name: string, location: string, organizationType: string){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}