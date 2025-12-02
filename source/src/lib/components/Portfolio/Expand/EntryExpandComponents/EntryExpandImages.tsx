type EntryExpandImagesProps = {
    images: string[];
};

function EntryExpandImages({ images }: EntryExpandImagesProps){
    return (
        <div className="w-full h-52 rounded-2xl bg-green-500 flex justify-evenly p-1">
            {images[0] && (
                <img src={`images/${images[0]}`} 
                    className="h-full w-96 object-cover rounded-xl" />
            )}
            {images[1] && (
                <img src={`images/${images[1]}`} 
                    className="h-full hidden lg:block w-96 object-cover rounded-xl" />
            )}
            {images[2] && (
                <img src={`images/${images[2]}`} 
                    className="h-full hidden 2xl:block w-96 object-cover rounded-xl" />
            )}
        </div>
    )
}

export default EntryExpandImages;