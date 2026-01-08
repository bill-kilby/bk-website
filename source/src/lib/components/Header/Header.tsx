import Introduction from "./Introduction.js";
import Title from "./Title.js";

function Header(){
    return (
        <div className="w-full mt-20 mb-10">
            <Title />
            <div className="w-full h-8" />
            <Introduction />
        </div>
    )
}

export default Header;