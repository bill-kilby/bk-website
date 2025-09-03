import type { OrganizationType } from "./OrganizationType.js";
import type { OrganizationLocation } from "./OrganizationLocation.js";

export class Organization{
    public readonly name: string;
    public readonly location: OrganizationLocation;
    public readonly organizationType: OrganizationType;

    constructor(name: string, location: OrganizationLocation, organizationType: OrganizationType){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}