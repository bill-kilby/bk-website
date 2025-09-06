import type { DataReader } from "../common/DataReader.js";
import type { Blog } from "../contracts/Blog.js";

export class BlogReader implements DataReader<Blog>{
    read(path: string): Promise<Blog> {
        throw new Error("Method not implemented.");
    }
}