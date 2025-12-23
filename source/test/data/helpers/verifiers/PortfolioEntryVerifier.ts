import { promises as fs } from "fs";
import type { PortfolioEntrySchema } from "../../../../src/data/portfolio/schemas/PortfolioEntrySchema.js";
import type { DataVerifier } from "../abstractions/DataVerifier.js";
import { join } from "path";
import { PortfolioTag } from "../../../../src/data/contracts/PortfolioTag.js";

export class PortfolioEntryVerifier implements DataVerifier<PortfolioEntrySchema>{
    private basePath = join(process.cwd(), "public", "images");
    private validTags = Object.values(PortfolioTag);

    public async verify(value: PortfolioEntrySchema): Promise<boolean> {
        return this.verifyTextHasNoHashtags(value.title)
            && this.verifyTags(value.tags)
            && this.verifyLinks(value.links)
            && this.verifyTextHasNoHashtags(value.thumbnail)
            && await this.verifyImageExists(value.thumbnail)
            && await this.verifyImages(value.images);
    }

    private async verifyImages(images: string[]) : Promise<boolean> {
        return this.verifyImageCount(images)
            && this.verifyImagesHaveNoHashtags(images)
            && await this.verifyImagesExist(images);
    }

    private verifyImageCount(images: string[]) : boolean {
        const result = images.length <= 3;
        if (!result) console.log(`There are not <= 3 images: ${images.length} found instead.`);
        return result;
    }

    private verifyImagesHaveNoHashtags(images: string[]) : boolean {
        return images.every(this.verifyTextHasNoHashtags)
    }

    private verifyTextHasNoHashtags(text : string) : boolean {
        const regex = /#[\w]+/g;
        return !regex.test(text);
    }

    private async verifyImagesExist(images: string[]) : Promise<boolean> {
        const results = await Promise.all(images.map(img => this.verifyImageExists(img)));
        return results.every(exists => exists);
    }

    private async verifyImageExists(path: string) : Promise<boolean>{
        const imagePath = join(this.basePath, path);
        
        try{
            await fs.access(imagePath);
            return true;
        } catch{
            console.log(`Image does not exist: ${imagePath}`);
            return false;
        }
    }

    private verifyTags(tags: string[]): boolean {
        return tags.every(tag => this.validTag(tag));
    }

    private validTag(tag : string) : boolean{
        const result = this.validTags.includes(tag as PortfolioTag);
        if (!result) console.log(`Tag does not exist: ${tag}. Needs to be set up here and added to the PortfolioTag enumerable.`);
        return result;
    }

    private verifyLinks(links: string[]) : boolean{
        return links.every(link => this.validLink(link));
    }

    private validLink(link: string) : boolean {
        try {
            new URL(link);
            return true;
        } catch {
            console.log(`Invalid link: ${link}`)
            return false;
        }
    }
}