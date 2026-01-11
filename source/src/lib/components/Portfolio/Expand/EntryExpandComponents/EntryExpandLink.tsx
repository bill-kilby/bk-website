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
            className="bg-oat-1000 rounded-xl hover:bg-amber-200 duration-500 transition-colors cursor-pointer
                    py-1 px-2 inline-block      
                    text-center text-amber-900 font-bold"
        >
            {url.hostname}
        </a>
    )
}

export default EntryExpandLink;