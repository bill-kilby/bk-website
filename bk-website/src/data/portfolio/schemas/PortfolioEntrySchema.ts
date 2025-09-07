export class PortfolioEntrySchema{
    public readonly title : string;
    public readonly description : string;
    public readonly technologies : string[];
    public readonly thumbnail : string;
    public readonly images : string[];

    public constructor(
        title : string,
        description : string,
        technologies : string[],
        thumbnail : string,
        images : string[],
    ){
        this.title = title;
        this.description = description;
        this.technologies = technologies;
        this.thumbnail = thumbnail;
        this.images = images;
    }
}