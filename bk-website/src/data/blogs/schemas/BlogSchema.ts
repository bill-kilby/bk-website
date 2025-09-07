export class BlogSchema{
    public readonly title : string;
    public readonly tags : string[];
    public readonly path : string;

    public constructor(
        title : string,
        tags : string[],
        path : string,
    ){
        this.title = title;
        this.tags = tags;
        this.path = path;
    }
}