type EntryExpandTitleProps = {
    title: string;
};

function EntryExpandTitle( { title } : EntryExpandTitleProps){
    return (
        <div className="w-full h-fit py-2 sm:py-4 
                        text-2xl sm:text-4xl lg:text-5xl font-extrabold text-amber-700 underline">
            {title}
        </div>
    )
}

export default EntryExpandTitle;