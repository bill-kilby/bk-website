type EntryExpandTitleProps = {
    title: string;
};

function EntryExpandTitle( { title } : EntryExpandTitleProps){
    return (
        <div className="w-full h-fit py-2 sm:py-4 
                        text-2xl sm:text-5xl lg:text-6xl font-extrabold text-amber-700 underline">
            {title}
        </div>
    )
}

export default EntryExpandTitle;