import React from "react";

const DetailCard = ({ text, price, bg }) => {
  return (
    <div className="col-md-4 col-6 mb-3">
      <div className={`card text-white ${bg} p-3`}>
        <h5>{text}</h5>
        <h2>{price}</h2>
      </div>
    </div>
  );
};

export default DetailCard;
