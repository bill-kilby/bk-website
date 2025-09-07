import type { BlogTag } from "./BlogTag.js";

export class Blog{
    public readonly title : string;
    public readonly tags : BlogTag[];
    public readonly path : string;

    public constructor(
        title : string,
        tags : BlogTag[],
        path : string,
    ){
        this.title = title;
        this.tags = tags;
        this.path = path;
    }
}