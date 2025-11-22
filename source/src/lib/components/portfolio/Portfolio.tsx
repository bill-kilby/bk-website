import type { PortfolioEntry } from "../../../data/contracts/PortfolioEntry.js";
import { PortfolioEntryReader } from "../../../data/portfolio/PortfolioEntryReader.js";
import PortfolioYear from "./PortfolioYear.js";

const files = import.meta.glob('/src/repositories/portfolio/**/*.json', {
  eager: true,
  as: "raw"}
);

type EntryMap = Record<string, PortfolioEntry[]>;
const map: EntryMap = {}; 
const reader = new PortfolioEntryReader();

for (const path in files){
  const match = path.match(/portfolio\/(\d{4})\//);
  if (!match) continue; // Exemplar lives outside of years.

  const year = match[1] as string;
  if (!map[year]) {
    map[year] = [];
  }

  map[year].push(reader.read(files[path]!));
}


function Portfolio(){
    return (
        <div className="w-full flex justify-center h-fit">
          <div className="w-384 h-fit bg-red-500">
            {
                Object
                  .entries(map)
                  .sort(([a], [b]) => Number(b) - Number(a)) 
                  .map(([year, entries]) => (
                    <PortfolioYear key={year} year={year} entries={entries} />
                ))
            }
          </div>
        </div>
    )
}

export default Portfolio;