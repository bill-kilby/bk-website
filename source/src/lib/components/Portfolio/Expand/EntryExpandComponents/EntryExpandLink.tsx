type EntryExpandLinkProps = {
    link : string;
}

function EntryExpandLink( { link } : EntryExpandLinkProps){
    const url = new URL(link);

    return (
        <a
            href={url.toString()}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 px-2 bg-slate-300 rounded-xl hover:bg-slate-400 duration-500 transition-colors cursor-pointer inline-block"
        >
            {url.hostname}
        </a>
    )
}

export default EntryExpandLink;