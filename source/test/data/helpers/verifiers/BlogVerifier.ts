import { promises as fs } from "fs";
import type { BlogSchema } from "../../../../src/data/blogs/schemas/BlogSchema.js";
import { BlogTag } from "../../../../src/data/contracts/BlogTag.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";
import { join } from "path";

export class BlogVerifier implements DataVerifier<BlogSchema>{
    private basePath = join(process.cwd(), "public", "repositories", "blogs");

    public async verify(value: BlogSchema): Promise<boolean> {
        const path = join(this.basePath, value.path);

        return this.hasValidTags(value.tags) && await this.hasBlogFile(path);
    }

    private async hasBlogFile(path : string) : Promise<boolean> {
        try{
            await fs.access(path);
            return true;
        } catch{
            console.error(`Blog is missing file ${path}`)
            return false;
        }
    }

    private hasValidTags(tags : string[]) : boolean{
        return tags.every(tag => this.validTag(tag));
    }

    private validTag(tag : string) : boolean{
        let values = Object.values(BlogTag);

        return values.some(x => x == tag);
    } 
}