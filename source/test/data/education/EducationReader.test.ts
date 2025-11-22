import { EducationReader } from "../../../src/data/education/EducationReader.js";

test("Read_GivenValidData_WithGrades_ReturnsExpectedObject", () => {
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
    
    let reader = new EducationReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.school).toBe("TestSchool");
    expect(result.overallGrade).toBe("TestOverallGrade");

    expect(result.modules.length).toBe(1);
    expect(result.modules[0]?.title).toBe("TestModuleTitle");
    expect(result.modules[0]?.grade).toBe("TestModuleGrade");
});

test("Read_GivenValidData_WithoutGrades_ReturnsExpectedObject", () => {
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
    
    let reader = new EducationReader();

    // Act
    let result = reader.read(response)

    // Assert
    expect(result).not.toBeNull();
    expect(result.fromDate).toEqual(new Date("2025-01-01"));
    expect(result.toDate).toEqual(new Date("2025-01-01"));
    expect(result.school).toBe("TestSchool");
    expect(result.overallGrade).toBe(undefined);

    expect(result.modules.length).toBe(1);
    expect(result.modules[0]?.title).toBe("TestModuleTitle");
    expect(result.modules[0]?.grade).toBe(undefined);
});

test("Read_GivenInvalidData_ThrowsError", () => {
    // Assemble
    let reader = new EducationReader();

    // Act + Assert
    expect(() => reader.read("invalidData")).toThrowError();
});