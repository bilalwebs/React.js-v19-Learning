// import React from "react";

// const SeriesCard = ({ currEle }) => {
//   const { name, img_url, cast, description, rating, genre, watch_url } =
//     currEle;
//   return (
//     <>
//       <li>
//         <div>
//           <div>
//             <img src={img_url} alt="qot.jpg" width={850} />
//           </div>
//           <h2>Name: {name}</h2>
//           <h3>Rating: {rating}</h3>
//           <p>Summary: {description}</p>
//           <p>Genre: {genre}</p>
//           <p>Cast: {cast}</p>
//           <a href={watch_url} target="_blank">
//             <button>Watch Now</button>
//           </a>
//         </div>
//       </li>
//     </>
//   );
// };

// export default SeriesCard;

// Option 2

import React from "react";
import "./../components/Netflix.css";
import styles from "./Netflix.module.css";
import styled from "styled-components";

const ButtonStyled = styled.button(({ $rating }) => ({
  padding: "1.2rem 2.4rem",
  border: "none",
  fontSize: "1.6rem",
  color: "white",
  backgroundColor: $rating >= 8.5 ? "red" : "green",
}));

const SeriesCard = ({
  name,
  img_url,
  cast,
  description,
  rating,
  genre,
  watch_url,
}) => {
  // ! option 1
  // const btn_style = {
  //   padding: "1.2rem 2.4rem",
  //   border: "none",
  //   fontSize: "1.6rem",
  //   color: "white",
  //   backgroundColor: rating >= 8.5 ? "red" : "green",
  // };
  // ! option 2 style-compinents npm use
  // const ButtonStyled = styled.button({
  //   padding: "1.2rem 2.4rem",
  //   border: "none",
  //   fontSize: "1.6rem",
  //   color: "white",
  //   backgroundColor: rating >= 8.5 ? "red" : "green",
  // });
  const ratingClass = rating >= 8.5 ? "super_hit" : "average";
  return (
    <>
      <li className={styles.card}>
        <div>
          <img src={img_url} alt="qot.jpg" width="40%" height="40%" />
        </div>
        <div className="card-content">
          <h2 className="text-3xl font-bold underline">Name: {name}</h2>
          <h3>
            Rating: <span className={`rating ${ratingClass}`}>{rating}</span>
          </h3>
          <p>Summary: {description}</p>
          <p>Genre: {genre.join(", ")}</p>
          <p>Cast: {cast.join(", ")}</p>
          <a href={watch_url} target="_blank">
            {/* <button style={btn_style}>Watch Now</button> */}
            <ButtonStyled $rating={rating}>Watch Now</ButtonStyled>
          </a>
        </div>
      </li>
    </>
  );
};

export default SeriesCard;
