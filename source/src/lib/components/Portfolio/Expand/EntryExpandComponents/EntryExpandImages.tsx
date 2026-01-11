import AnimatedLine from "../../../Background/AnimatedLine.js";
import AnimatedLineType from "../../../Background/AnimatedLineType.js";
import LineColour from "../../../Background/LineColour/LineColour.js";

type EntryExpandImagesProps = {
    images: string[];
};

function EntryExpandImages({ images }: EntryExpandImagesProps){
    return (
        <div className="relative w-full flex justify-evenly px-1 py-1 2xl:py-4 bg-oat-500">

            <div className="z-10 absolute hidden w-full h-full top-0 left-0 
                            lg:flex lg:flex-col justify-evenly gap-4">
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourOne} delay={0} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourTwo} delay={250} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourThree} delay={500} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourFour} delay={750} />
            </div>

            {images[0] && (
                <img src={`images/${images[0]}`} 
                    className="z-15 h-48 w-94 object-cover rounded-xl" />
            )}
            {images[1] && (
                <img src={`images/${images[1]}`} 
                    className="z-15 h-48 hidden lg:block w-94 object-cover rounded-xl 2xl:mt-4" />
            )}
            {images[2] && (
                <img src={`images/${images[2]}`} 
                    className="z-15 h-48 hidden 2xl:block w-94 object-cover rounded-xl 2xl:mt-8" />
            )}
        </div>
    )
}

export default EntryExpandImages;