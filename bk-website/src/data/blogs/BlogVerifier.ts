import type { DataVerifier } from "../common/DataVerifier.js";
import { BlogTag } from "../contracts/BlogTag.js";
import type { BlogSchema } from "./schemas/BlogSchema.js";

export class BlogVerifier implements DataVerifier<BlogSchema>{
    public async verify(value: BlogSchema): Promise<boolean> {
        return this.hasValidTags(value.tags)
                && await this.hasBlogFile(value.path);
    }

    private async hasBlogFile(path : string) : Promise<boolean> {
        try{
            let response = await fetch(path);
            return response.ok;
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