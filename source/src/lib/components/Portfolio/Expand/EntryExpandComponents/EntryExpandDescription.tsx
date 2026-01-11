type EntryExpandDescriptionProps = {
    description: string;
};

function EntryExpandDescription( { description } : EntryExpandDescriptionProps){
    return (
        <div className="w-full h-fit max-h-1/2 sm:py-4 px-4 sm:px-8 xl:px-32
                        sm:text-lg lg:text-2xl text-amber-950 sm:font-medium overflow-y-auto">
            {description}
        </div>
    )
}

export default EntryExpandDescription;