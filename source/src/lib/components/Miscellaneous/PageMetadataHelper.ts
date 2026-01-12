type PageMetadata = {
    title : string,
    description : string,
    ogTitle : string,
    ogDescription : string,
}

function UpdatePageMetadata(metadata: PageMetadata) {
    document.title = metadata.title;
    SetMetaByName("description", metadata.description);
    SetMetaByProperty("og:title", metadata.ogTitle);
    SetMetaByProperty("og:description", metadata.ogDescription);
}

function SetMetaByName(name: string, value: string) {
    const tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) return;
    tag.setAttribute("content", value);
}

function SetMetaByProperty(property: string, value: string) {
    const tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) return;
    tag.setAttribute("content", value);
}


export default UpdatePageMetadata;