import type { DataVerifier } from "../common/DataVerifier.js";
import type { BlogSchema } from "./schemas/BlogSchema.js";

export class BlogVerifier implements DataVerifier<BlogSchema>{
    verify(value: BlogSchema): boolean {
        throw new Error("Method not implemented.");
    }
}