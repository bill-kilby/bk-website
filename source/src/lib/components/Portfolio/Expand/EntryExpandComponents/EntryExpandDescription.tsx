type EntryExpandDescriptionProps = {
    description: string;
};

function EntryExpandDescription( { description } : EntryExpandDescriptionProps){
    return (
        <div className="w-full h-fit py-4 px-8
                        text-lg text-slate-100
                        bg-slate-900">
            {description}
        </div>
    )
}

export default EntryExpandDescription;