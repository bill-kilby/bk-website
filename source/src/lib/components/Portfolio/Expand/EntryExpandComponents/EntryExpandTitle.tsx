type EntryExpandTitleProps = {
    title: string;
};

function EntryExpandTitle( { title } : EntryExpandTitleProps){
    return (
        <div className="w-full h-fit py-4 
                        text-4xl font-extrabold text-white underline
                        bg-slate-900">
            {title}
        </div>
    )
}

export default EntryExpandTitle;