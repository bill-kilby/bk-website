import { readdirSync } from "fs";
import { join } from "path";

export async function getEntriesInFolder<T>(path : string) : Promise<T[]> {
    let filePaths = getFilePathsInFolder(path);

    return await Promise.all(filePaths.map(path => toSchema<T>(path)));
}

function getFilePathsInFolder(path : string) : string[]{
    return readdirSync(path, {withFileTypes: true})
        .filter(v => v.isFile())
        .map(v => join(path, v.name));
}
    
async function toSchema<T>(path: string): Promise<T> {
    const result = await fetch(path);
    const json = await result.text();
    const schema: T = JSON.parse(json);
    return schema;
}