import { WorkExperienceReader } from "../../../src/data/work_experience/WorkExperienceReader.js";

const response = JSON.stringify({
    fromDate: "2025-01-01",
    toDate: "2025-01-01",
    company: "TestCompany",
    highlights: [
        {
            title: "TestHighlightTitle",
            description: "TestHighlightDescription",
        }
    ]
})

test("Read_GivenValidData_ReturnsExpectedObject", () => {
    // Assemble
    let reader = new WorkExperienceReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.company).toBe("TestCompany");

    expect(result.highlights.length).toBe(1);
    expect(result.highlights[0]?.title).toBe("TestHighlightTitle");
    expect(result.highlights[0]?.description).toBe("TestHighlightDescription");
});

test("Read_GivenInvalidData_ThrowsError", () => {
    // Assemble
    let reader = new WorkExperienceReader();

    // Act + Assert
    expect(() => reader.read("invalidData")).toThrowError();
});