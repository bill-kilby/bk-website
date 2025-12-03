export class PortfolioEntrySchema{
    public readonly title : string;
    public readonly description : string;
    public readonly tags : string[];
    public readonly thumbnail : string;
    public readonly images : string[];
    public readonly links : string[];

    public constructor(
        title : string,
        description : string,
        tags : string[],
        thumbnail : string,
        images : string[],
        links : string[]
    ){
        this.title = title;
        this.description = description;
        this.tags = tags;
        this.thumbnail = thumbnail;
        this.images = images;
        this.links = links;
    }
}