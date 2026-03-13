import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const SearchFilter = ({ search, setSearch, region, setRegion, darkMode }) => {
  return (
    <div
      className={
        darkMode
          ? "bg-[hsl(207,26%,17%)] pt-20 flex justify-between gap-10 lg:px-60 flex-col px-5 lg:flex-row"
          : "bg-[hsl(0,0%,98%)] pt-20 flex justify-between gap-10 lg:px-60 flex-col px-5 lg:flex-row"
      }
    >
      <div
        className={
          darkMode
            ? "bg-[hsl(209,23%,22%)] text-white w-80vh lg:w-1/3 h-14 rounded flex gap-4 px-8 items-center"
            : "bg-white text-black w-80vh lg:w-1/3 h-14 rounded flex gap-4 px-8 items-center shadow-sm"
        }
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} className={darkMode ? "text-white" : "text-black"} />
        <input
          className={
            darkMode
              ? "text-white bg-transparent placeholder-gray-300"
              : "text-black bg-transparent placeholder-black"
          }
          placeholder="Search for country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        ></input>
      </div>
      <select
        className={
          darkMode
            ? "bg-[hsl(209,23%,22%)] w-50 rounded text-white p-3"
            : "bg-white w-50 rounded text-black p-3 shadow-sm"
        }
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="" hidden>
          Filter by Region
        </option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
};

export default SearchFilter;
