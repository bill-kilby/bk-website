import UpdatePageMetadata from "../../../../src/lib/components/Miscellaneous/PageMetadataHelper.js";

test("UpdatePageMetadata_UpdatesRelevantMetadata", () => {
    // Assemble
    document.head.innerHTML = `
      <title>EmptyTitle</title>
      <meta name="description" content="EmptyDescription" />
      <meta property="og:title" content="EmptyOGTitle" />
      <meta property="og:description" content="EmptryOGDescription" />
    `;

    // Act
    UpdatePageMetadata({
      title: "TestTitle",
      description: "TestDescription",
      ogTitle: "TestOGTitle",
      ogDescription: "TestOGDescription",
    });

    // Assert
    expect(document.title).toBe("TestTitle");

    expect(
      document.querySelector('meta[name="description"]')?.getAttribute("content")
    ).toBe("TestDescription");

    expect(
      document.querySelector('meta[property="og:title"]')?.getAttribute("content")
    ).toBe("TestOGTitle");

    expect(
      document.querySelector('meta[property="og:description"]')?.getAttribute("content")
    ).toBe("TestOGDescription");

    // Cleanup
    document.head.innerHTML = "";
});