export class OrganizationSchema{
    public name: string;
    public location: string;
    public organizationType: string;

    constructor(name: string, location: string, organizationType: string){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}