import type { OrganizationType } from "./OrganizationType.js";
import type { OrganizationLocation } from "./OrganizationLocation.js";

export class Organization{
    public name: string;
    public location: OrganizationLocation;
    public organizationType: OrganizationType;

    constructor(name: string, location: OrganizationLocation, organizationType: OrganizationType){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}