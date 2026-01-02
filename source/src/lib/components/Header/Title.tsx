import AnimatedTitleText from "./AnimatedTitleText.js";

function Title(){
    return (
        <div className="bg-oat-500/95 pb-6 pt-4 sm:py-8 lg:px-8 lg:rounded-4xl
                        text-shadow-md text-shadow-gray-900 text-center lg:text-left
                        w-full lg:mx-auto lg:w-200 xl:w-260">
            <div className="w-full font-bold text-amber-100
                            text-2xl sm:text-3xl lg:text-4xl xl:text-6xl">
                Hey,
            </div>
            <div className="w-full font-bold text-white
                            text-5xl sm:text-6xl lg:text-8xl xl:text-9xl">
                I'm <AnimatedTitleText />
            </div>
        </div>
    )
}

export default Title;