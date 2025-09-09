import { promises as fs } from "fs";
import type { BlogSchema } from "../../../../src/data/blogs/schemas/BlogSchema.js";
import { BlogTag } from "../../../../src/data/contracts/BlogTag.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";

export class BlogVerifier implements DataVerifier<BlogSchema>{
    public async verify(value: BlogSchema): Promise<boolean> {
        return this.hasValidTags(value.tags) && await this.hasBlogFile(value.path);
    }

    private async hasBlogFile(path : string) : Promise<boolean> {
        try{
            await fs.access(path);
            return true;
        } catch{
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