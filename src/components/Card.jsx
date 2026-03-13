import React from "react";
import { Link } from "react-router-dom";

const Card = ({ img, name, population, region, capital, darkMode }) => {
  return (
    <Link to={`/country/${name}`}>
      <div className="w-70 h-80 rounded overflow-hidden shadow-sm">
        <img src={img} className="w-full h-1/2 object-cover"></img>
        <div
          className={
            darkMode
              ? "text-white h-1/2 p-5 bg-[hsl(209,23%,22%)]"
              : "text-black h-1/2 p-5 bg-white"
          }
        >
          <div className="font-bold text-lg mb-3">{name}</div>
          <div className="text-sm mb-1">
            Population: {population.toLocaleString()}
          </div>
          <div className="text-sm mb-1">Region: {region}</div>
          <div className="text-sm mb-1">Captital: {capital}</div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
