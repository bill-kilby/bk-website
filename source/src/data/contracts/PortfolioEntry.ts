import type { PortfolioTechnology } from "./PortfolioTechnology.js";

export class PortfolioEntry{
    public readonly title : string;
    public readonly description : string;
    public readonly technologies : PortfolioTechnology[];
    public readonly thumbnail : string;
    public readonly images : string[];
    public readonly links : string[];

    public constructor(
        title : string,
        description : string,
        technologies : PortfolioTechnology[],
        thumbnail : string,
        images : string[],
        links : string[]
    ){
        this.title = title;
        this.description = description;
        this.technologies = technologies;
        this.thumbnail = thumbnail;
        this.images = images;
        this.links = links;
    }
}