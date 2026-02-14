import React from "react";
import seriesData from "../api/seriesData.json";
import SeriesCard from "./SeriesCard";

export const NetflixSeriesCard = () => {
  return (
    <ul className="grid grid-three-cols">
      {/* Option 1 */}
      {/* {seriesData.map((curreElement) => (
        <SeriesCard currEle={curreElement} key={curreElement.id} />
      ))} */}

      {/* Option 2 */}
      {seriesData.map((curreElement) => (
        <SeriesCard {...curreElement} key={curreElement.id} />
      ))}
    </ul>
  );
};
