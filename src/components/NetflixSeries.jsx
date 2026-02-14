import React from "react";
const NetflixSeries = () => {
  const name = "Queen Of Tears";
  const rating = 8.2;
  const summary =
    "Sumamry:Baek Hyun-woo and Hong Hae-in navigate a tense relationship, both at home and at work. But upon deciding his future, Hyun-woo pays a visit to his family.";

  const returnGenre = () => {
    const genre = "Romco";
    return genre;
  };

  const age = 13;

  // let canWatch = "not available";
  // if (age >= 18) canWatch = "available";

  const canWatch = () => {
    if (age >= 18) return "Available";
    return "notavailable";
  };

  return (
    <>
      <div>
        <div>
          <img src="/images/qot.jpg" alt="qot.jpg" width={850} />
        </div>
        <h2>Name: {name}</h2>
        <h3>Rating: {rating / 55}</h3>
        <p>{summary}</p>
        <p>Genre: {returnGenre()}</p>
        {/* <button>{age >= 18 ? "availabe" : "Not Avaivalble"}</button> */}
        <button>{canWatch()}</button>
      </div>
    </>
  );
};

export default NetflixSeries;
