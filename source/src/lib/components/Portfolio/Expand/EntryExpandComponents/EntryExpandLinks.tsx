import EntryExpandLink from "./EntryExpandLink.js";

type EntryExpandLinksProps = {
    links : string[],
}

function EntryExpandLinks( { links } : EntryExpandLinksProps){
    return (
        <div className="w-full flex flex-wrap justify-evenly gap-4 p-2 bg-slate-900 rounded-3xl  my-1">
            {
                links.map((link, index) => (
                    <EntryExpandLink key={index} link={link} />
                ))
            }
        </div>
    );
}

export default EntryExpandLinks;