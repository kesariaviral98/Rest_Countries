import React from "react";
import Navbar from "./components/Navbar";
import SearchFilter from "./components/SearchFilter";
import CardsContainer from "./components/CardsContainer";
import { useState, useEffect } from "react";
import axios from "axios";

const App = ({ darkMode, setDarkMode }) => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(
        "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital",
      );
      setCountries(response.data);
    }

    fetchData();
  }, []);

  const filteredCountries = countries.filter((c) => {
    if (region === "") {
      if (c.name.common.toLowerCase().includes(search.toLowerCase())) {
        return true;
      } else {
        return false;
      }
    } else {
      if (
        c.name.common.toLowerCase().includes(search.toLowerCase()) &&
        c.region === region
      ) {
        return true;
      } else {
        return false;
      }
    }
  });



  return (
    <>
    <div
    className={
      darkMode
        ? "min-h-screen bg-[hsl(207,26%,17%)] text-white"
        : "min-h-screen bg-[hsl(0,0%,98%)] text-[hsl(200,15%,8%)]"
    }
  >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        region={region}
        setRegion={setRegion}
        darkMode={darkMode}
      />
      <CardsContainer countries={filteredCountries} darkMode={darkMode} />
      </div>
    </>
  );
};

export default App;
