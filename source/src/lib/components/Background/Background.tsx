import AnimatedLine from "./AnimatedLine.js";
import AnimatedLineType from "./AnimatedLineType.js";
import BackgroundBlurEffect from "./BackgroundBlurEffect.js";
import LineColour from "./LineColour/LineColour.js";

function Background(){
    return (
        <div className="fixed h-full inset-0 -z-50 from-oat-500 to-oat-1000 bg-linear-to-tl flex justify-center">
            <BackgroundBlurEffect />

            <div className="w-52 h-full absolute top-0 left-1/5 flex space-x-2 z-10">
                <AnimatedLine lineType={AnimatedLineType.Vertical} colour={LineColour.ColourOne} delay={0} />
                <AnimatedLine lineType={AnimatedLineType.Vertical} colour={LineColour.ColourTwo} delay={150} />
                <AnimatedLine lineType={AnimatedLineType.Vertical} colour={LineColour.ColourThree} delay={300} />
                <AnimatedLine lineType={AnimatedLineType.Vertical} colour={LineColour.ColourFour} delay={450} />
            </div>
            
            <div className="h-52 w-full absolute top-1/6 left-0 hidden lg:flex flex-col space-y-2 z-20">
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourOne} delay={1500} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourTwo} delay={1750} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourThree} delay={2000} />
                <AnimatedLine lineType={AnimatedLineType.Horizontal} colour={LineColour.ColourFour} delay={2250} />
            </div>
        </div>
    );
}

export default Background;