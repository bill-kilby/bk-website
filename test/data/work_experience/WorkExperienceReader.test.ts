import { WorkExperienceReader } from "../../../src/data/work_experience/WorkExperienceReader.js";
import { WorkExperienceVerifier } from "../../../src/data/work_experience/WorkExperienceVerifier.js";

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

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new WorkExperienceReader([]);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(WorkExperienceVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.company).toBe("TestCompany");

    expect(result.highlights.length).toBe(1);
    expect(result.highlights[0]?.title).toBe("TestHighlightTitle");
    expect(result.highlights[0]?.description).toBe("TestHighlightDescription");

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new WorkExperienceReader([]);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(WorkExperienceVerifier.prototype, 'verify').mockReturnValue(false);

    // Act + Assert
    await expect(reader.read("mock")).rejects.toThrow();

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new WorkExperienceReader([]);

    // Act + Assert
    await expect(reader.read("invalidPath")).rejects.toThrow();
});