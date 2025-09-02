import type { OrganizationType } from "./OrganizationType.js";
import type { OrganizationLocation } from "./OrganizationLocation.js";

export class Organization{
    name: string;
    location: OrganizationLocation;
    organizationType: OrganizationType;

    constructor(name: string, location: OrganizationLocation, organizationType: OrganizationType){
        this.name = name;
        this.location = location;
        this.organizationType = organizationType;
    }
}