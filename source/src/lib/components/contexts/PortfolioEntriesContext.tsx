import { createContext, useMemo } from "react";
import type { PortfolioEntry } from "../../../data/contracts/PortfolioEntry.js";
import { PortfolioEntryReader } from "../../../data/portfolio/PortfolioEntryReader.js";

type YearMap = Record<number, PortfolioEntry[]>;
type TitleMap = Record<string, PortfolioEntry>;
type PortfolioEntries = {
    byYear : YearMap;
    byTitle : TitleMap; 
};

const files = import.meta.glob('/src/repositories/portfolio/**/*.json', {
  eager: true,
  as: "raw"}
);

function loadPortfolioEntries(): PortfolioEntries {
  const yearMap: YearMap = {}; 
  const titleMap: TitleMap = {};
  const reader = new PortfolioEntryReader();

  for (const path in files) {
    const match = path.match(/portfolio\/(\d{4})\//);
    if (!match) continue;

    const year = Number(match[1]!);
    yearMap[year] ??= [];

    const entry = reader.read(files[path]!);
    yearMap[year].push(entry);
    titleMap[entry.title] = entry;
  }

  return { byYear: yearMap, byTitle: titleMap };
}

export const PortfolioEntriesContext = createContext<PortfolioEntries | undefined>(undefined);
export const PortfolioEntriesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const entries = useMemo(() => loadPortfolioEntries(), []);

    return (
        <PortfolioEntriesContext.Provider value={entries}>
            {children}
        </PortfolioEntriesContext.Provider>
    )
}