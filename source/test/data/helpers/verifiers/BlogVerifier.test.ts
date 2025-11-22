import { BlogVerifier } from "./BlogVerifier.js";
import { BlogSchema } from "../../../../src/data/blogs/schemas/BlogSchema.js";
import { BlogTag } from "../../../../src/data/contracts/BlogTag.js";
import { promises as fs } from "fs";

const verifier = new BlogVerifier();

const tags: string[] = [];
for (const tag of Object.values(BlogTag)) {
    tags.push(tag);
}

test.each(tags)(
    "Verify_GivenValidData_ReturnsTrue_ForTag%s",
    async (tag) => {
        // Assemble
        let input = new BlogSchema("TestBlogTitle", [tag], "TestBlogPath");
        let spy = vi.spyOn(fs, "access").mockResolvedValue();

        // Act
        let result = await verifier.verify(input)

        // Assert
        expect(result).toBe(true);

        // Cleanup
        spy.mockClear();
    }
);

test("Verify_GivenInvalidTag_ReturnsFalse", async () => {
    // Assemble
    let input = new BlogSchema("TestBlogTitle", ["InvalidTag"], "TestBlogPath");
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("validMdFile"));

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);

    // Cleanup
    spy.mockClear();
});

// TODO: This is not doing what it expects - it is passing because of the above; it is identical.
test("Verify_GivenPathWithNoBlogFile_ReturnsFalse", async () => {
    // Assemble
    let input = new BlogSchema("TestBlogTitle", ["InvalidTag"], "TestBlogPath");
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("validMdFile"));

    // Act
    let result = await verifier.verify(input)

    // Assert
    expect(result).toBe(false);

    // Cleanup
    spy.mockClear();
});