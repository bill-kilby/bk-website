import type { DataReader } from "../common/DataReader.js";
import { Blog } from "../contracts/Blog.js";
import type { BlogTag } from "../contracts/BlogTag.js";
import type { BlogSchema } from "./schemas/BlogSchema.js";

export class BlogReader implements DataReader<Blog>{
    public read(json: string): Blog {
        const schema = this.readJson(json);

        return new Blog(
            schema.title,
            this.toDomain(schema.tags),
            schema.path,
        );
    }

    private toDomain(tags : string[]) : BlogTag[]{
        return tags.map(v => v as BlogTag);
    }
    
    private readJson(json: string): BlogSchema {
        const schema: BlogSchema = JSON.parse(json);
        return schema;
    }
}