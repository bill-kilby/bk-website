export class OrganizationSchema{
    name: string;
    location: string;
    organizationType: string;

    constructor(name: string, location: string, organizationType: string){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}