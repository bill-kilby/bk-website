import type { DataReader } from "../common/DataReader.js";
import { Blog } from "../contracts/Blog.js";
import type { BlogTag } from "../contracts/BlogTag.js";
import { BlogVerifier } from "./BlogVerifier.js";
import type { BlogSchema } from "./schemas/BlogSchema.js";

export class BlogReader implements DataReader<Blog>{
    private readonly verifier : BlogVerifier = new BlogVerifier();

    public async read(path: string): Promise<Blog> {
        const schema = await this.readJson(path);
        console.log(schema);
        const isValid = await this.verifier.verify(schema);
        console.log(schema.tags[0]);
        console.log(isValid);
        
        if (!isValid) throw new Error(`Invalid schema: ${JSON.stringify(schema)}.`);

        return new Blog(
            schema.title,
            this.toDomain(schema.tags),
            schema.path,
        );
    }

    private toDomain(tags : string[]) : BlogTag[]{
        return tags.map(v => v as BlogTag);
    }
    
    private async readJson(path: string): Promise<BlogSchema> {
        const result = await fetch(path);
        const json = await result.text();
        const schema: BlogSchema = JSON.parse(json);
        return schema;
    }
}