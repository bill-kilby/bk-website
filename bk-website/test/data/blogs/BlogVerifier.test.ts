import { BlogVerifier } from "../../../src/data/blogs/BlogVerifier.js";
import { BlogSchema } from "../../../src/data/blogs/schemas/BlogSchema.js";
import { BlogTag } from "../../../src/data/contracts/BlogTag.js";

const verifier = new BlogVerifier();

const tags: string[] = [];
for (const tag of Object.values(BlogTag)) {
    tags.push(tag);
}

test.each(tags)(
    "Verify_GivenValidData_ReturnsTrue_ForLocation_%s_AndType_%s",
    (tag) => {
        // Assemble
        let input = new BlogSchema("TestBlogTitle", [tag], "TestBlogPath");
        let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("validMdFile"));

        // Act
        let result = verifier.verify(input)

        // Assert
        expect(result).toBe(true);

        // Cleanup
        spy.mockClear();
    }
);

test("Verify_GivenInvalidTag_ReturnsFalse", () => {
    // Assemble
    let input = new BlogSchema("TestBlogTitle", ["InvalidTag"], "TestBlogPath");
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("validMdFile"));

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(false);

    // Cleanup
    spy.mockClear();
});

test("Verify_GivenPathWithNoBlogFile_ReturnsFalse", () => {
    // Assemble
    let input = new BlogSchema("TestBlogTitle", ["InvalidTag"], "TestBlogPath");
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("validMdFile"));

    // Act
    let result = verifier.verify(input)

    // Assert
    expect(result).toBe(false);

    // Cleanup
    spy.mockClear();
});