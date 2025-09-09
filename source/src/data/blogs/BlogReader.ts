import type { DataReader } from "../common/DataReader.js";
import { Blog } from "../contracts/Blog.js";
import type { BlogTag } from "../contracts/BlogTag.js";
import type { BlogSchema } from "./schemas/BlogSchema.js";

export class BlogReader implements DataReader<Blog>{
    public async read(path: string): Promise<Blog> {
        const schema = await this.readJson(path);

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