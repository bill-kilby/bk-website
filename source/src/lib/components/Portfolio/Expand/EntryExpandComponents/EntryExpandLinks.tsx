import EntryExpandLink from "./EntryExpandLink.js";

type EntryExpandLinksProps = {
    links : string[],
}

function EntryExpandLinks( { links } : EntryExpandLinksProps){
    return (
        <div className="w-full flex flex-wrap justify-evenly gap-4 mt-1 mb-3">
            {
                links.map((link, index) => (
                    <EntryExpandLink key={index} link={link} />
                ))
            }
        </div>
    );
}

export default EntryExpandLinks;