import { PortfolioEntryReader } from "../../../data/portfolio/PortfolioEntryReader.js";
import PortfolioRow from "./PortfolioRow.js";

const files = import.meta.glob('/src/repositories/portfolio/*.json', {
  eager: true,
  as: "raw"});
const reader = new PortfolioEntryReader();

const entries = await Promise.all(
  Object.values(files).map(x => reader.read(x)).filter(x => !x.title.includes("Exemplar"))
);


function Portfolio(){
    return (
        <div className="w-full flex justify-center h-fit">
          <div className="w-384 h-fit bg-red-500">
            <PortfolioRow entries={entries} />

          </div>
        </div>
    )
}

export default Portfolio;