import { EducationReader } from "../../../src/data/education/EducationReader.js";
import { EducationVerifier } from "../../../src/data/education/EducationVerifier.js";

test("Read_GivenValidData_WithGrades_ReturnsExpectedObject", async () => {
    // Assemble
    const response = JSON.stringify({
        fromDate: "2025-01-01",
        toDate: "2025-01-01",
        school: "TestSchool",
        overallGrade: "TestOverallGrade",
        modules: [
            {
                title: "TestModuleTitle",
                grade: "TestModuleGrade",
            }
        ]
    });
    
    let reader = new EducationReader([]);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(EducationVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.school).toBe("TestSchool");
    expect(result.overallGrade).toBe("TestOverallGrade");

    expect(result.modules.length).toBe(1);
    expect(result.modules[0]?.title).toBe("TestModuleTitle");
    expect(result.modules[0]?.grade).toBe("TestModuleGrade");

    // Cleanup
    spy.mockClear();
});

test("Read_GivenValidData_WithoutGrades_ReturnsExpectedObject", async () => {
    // Assemble
    const response = JSON.stringify({
        fromDate: "2025-01-01",
        toDate: "2025-01-01",
        school: "TestSchool",
        modules: [
            {
                title: "TestModuleTitle",
            }
        ]
    });
    
    let reader = new EducationReader([]);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(EducationVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.school).toBe("TestSchool");
    expect(result.overallGrade).toBe(undefined);

    expect(result.modules.length).toBe(1);
    expect(result.modules[0]?.title).toBe("TestModuleTitle");
    expect(result.modules[0]?.grade).toBe(undefined);

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    const response = undefined;

    let reader = new EducationReader([]);
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(EducationVerifier.prototype, 'verify').mockReturnValue(false);

    // Act + Assert
    await expect(reader.read("mock")).rejects.toThrow();

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new EducationReader([]);

    // Act + Assert
    await expect(reader.read("invalidPath")).rejects.toThrow();
});