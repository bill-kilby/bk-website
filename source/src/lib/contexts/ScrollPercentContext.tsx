import { createContext, useEffect, useState } from "react";

export const ScrollPercentContext = createContext<number>(0);
export const ScrollPercentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [scrollPercent, setScrollPercent] = useState(0);

    useEffect(() => {
        function handleScroll() {
            setScrollPercent(getScrollPercent());
        }

        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return <ScrollPercentContext.Provider value={scrollPercent}>
        {children}
    </ScrollPercentContext.Provider>
}

function getScrollPercent() {
    const currentScroll = document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    return (currentScroll / maxScroll) * 100;
}