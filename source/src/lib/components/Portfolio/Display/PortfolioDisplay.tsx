import { useContext } from "react";
import PortfolioYear from "./PortfolioYear.js";
import { PortfolioEntriesContext } from "../../../contexts/PortfolioEntriesContext.js";

function PortfolioDisplay(){
  const entries = useContext(PortfolioEntriesContext)

  return (
      <div className="w-full flex justify-center h-fit">
        <div className="w-384 h-fit bg-red-500">
          {
              Object
                .entries(entries!.byYear)
                .sort(([a], [b]) => Number(b) - Number(a)) 
                .map(([year, entries]) => (
                  <PortfolioYear key={year} year={year} entries={entries} />
              ))
          }
        </div>
      </div>
  )
}

export default PortfolioDisplay;