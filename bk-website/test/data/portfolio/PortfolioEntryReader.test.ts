import { PortfolioTechnology } from "../../../src/data/contracts/PortfolioTechnology.js";
import { PortfolioEntryReader } from "../../../src/data/portfolio/PortfolioEntryReader.js";
import { PortfolioEntryVerifier } from "../../../src/data/portfolio/PortfolioEntryVerifier.js";

const response = JSON.stringify({
        title: "TestTitle",
        description: "TestDescription",
        technologies:[
            "C#"
        ],
        thumbnail: "TestThumbnail",
        images:[
            "TestImagePath"
        ]
    }
);

test("Read_GivenValidData_ReturnsExpectedObject", async () => {
    // Assemble
    let reader = new PortfolioEntryReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(PortfolioEntryVerifier.prototype, 'verify').mockReturnValue(true);

    // Act
    let result = await reader.read("mock")

    // Assert
    expect(result).not.toBeNull();
    expect(result.title).toBe("TestTitle");
    expect(result.description).toBe("TestDescription");
    expect(result.thumbnail).toBe("TestThumbnail");

    expect(result.technologies).not.toBeNull();
    expect(result.technologies.length).toBe(1);
    expect(result.technologies[0]).toBe(PortfolioTechnology.CSharp);
    
    expect(result.images).not.toBeNull();
    expect(result.images.length).toBe(1);
    expect(result.images[0]).toBe("TestImagePath");

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidData_ThrowsError", async () => {
    // Assemble
    let reader = new PortfolioEntryReader();
    let spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(response));
    vi.spyOn(PortfolioEntryVerifier.prototype, 'verify').mockReturnValue(false);

    // Act + Assert
    await expect(reader.read("mock")).rejects.toThrow();

    // Cleanup
    spy.mockClear();
});

test("Read_GivenInvalidPath_ThrowsError", async () => {
    // Assemble
    let reader = new PortfolioEntryReader();

    // Act + Assert
    await expect(reader.read("invalidPath")).rejects.toThrow();
});