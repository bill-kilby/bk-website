import { BlogReader } from "../../../src/data/blogs/BlogReader.js";
import { BlogTag } from "../../../src/data/contracts/BlogTag.js";

const response = JSON.stringify({
        title: "TestBlog",
        tags:[
            "ExampleTag",
        ],
        path: "TestPath",
    }
);

test("Read_GivenValidData_ReturnsExpectedObject", () => {
    // Assemble
    let reader = new BlogReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.title).toBe("TestBlog");
    expect(result.path).toBe("TestPath");

    expect(result.tags).not.toBeNull();
    expect(result.tags.length).toBe(1);
    expect(result.tags[0]).toBe(BlogTag.ExampleTag);
});

test("Read_GivenInvalidData_ThrowsError", () => {
    // Assemble
    let reader = new BlogReader();

    // Act + Assert
    expect(() => reader.read("invalidData")).toThrowError();
});