import { BlogReader } from "../../../src/data/blogs/BlogReader.js";
import { BlogVerifier } from "../../../src/data/blogs/BlogVerifier.js";
import { BlogTag } from "../../../src/data/contracts/BlogTag.js";

const response = JSON.stringify({
        title: "TestBlog",
        tags:[
            "ExampleTag",
        ],
        path: "TestPath",
    }
);

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new BlogReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(BlogVerifier.prototype, 'verify').mockResolvedValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.title).toBe("TestBlog");
    expect(result.path).toBe("TestPath");

    expect(result.tags).not.toBeNull();
    expect(result.tags.length).toBe(1);
    expect(result.tags[0]).toBe(BlogTag.ExampleTag);

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new BlogReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(BlogVerifier.prototype, 'verify').mockResolvedValue(false);

    // Act + Assert
    await expect(reader.read("mock")).rejects.toThrow();

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new BlogReader();

    // Act + Assert
    await expect(reader.read("invalidPath")).rejects.toThrow();
});