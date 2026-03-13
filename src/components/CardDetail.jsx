import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const CardDetail = ({ darkMode }) => {
  const [countries, setCountries] = useState([]);
  const [borderCountries, setBorderCountries] = useState([]);
  const { name } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(
          `https://restcountries.com/v3.1/name/${name}?fullText=true&fields=name,flags,population,region,capital,subregion,currencies,languages,tld,cca3,borders`,
        );
        setCountries(response.data);
        const borders = response.data[0].borders;
        if (borders) {
          const borderRes = await axios.get(
            `https://restcountries.com/v3.1/alpha?codes=${borders.join(",")}`,
          );

          const names = borderRes.data.map((c) => c.name.common);
          setBorderCountries(names);
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchData();
  }, [name]);

  if (countries.length === 0)
    return <p className="text-white p-5">Loading...</p>;

  const c = countries[0];

  const nativeName = c.name.nativeName
    ? Object.values(c.name.nativeName)[0].common
    : "N/A";

  const population = c.population.toLocaleString();

  const currencies = c.currencies
    ? Object.values(c.currencies)
        .map((cur) => `${cur.name} (${cur.symbol})`)
        .join(", ")
    : "N/A";

  const languages = c.languages ? Object.values(c.languages).join(", ") : "N/A";

  const tld = c.tld ? c.tld.join(", ") : "N/A";

  return (
    <div
      className={
        darkMode
          ? "bg-[hsl(207,26%,17%)] text-white w-full min-h-screen p-5"
          : "bg-[hsl(0,0%,98%)] text-black w-full min-h-screen p-5"
      }
    >
      <div className="lg:px-55 flex flex-col gap-10 lg:flex-row lg:gap-20">
        <img
          src={c.flags.png}
          alt={c.name.common}
          className="w-full lg:w-1/2 lg:h-96 object-cover"
        />
        <div
          className={
            darkMode
              ? "bg-[hsl(207,26%,17%)] text-white w-full min-h-screen p-5"
              : "bg-[hsl(0,0%,98%)] text-black w-full min-h-screen p-5"
          }
        >
          <div className="text-3xl mb-5 font-bold  lg:mb-8 lg:mt-8">
                {c.name.common}
              </div>
          <div className="grid grid-cols-1 lg:w-200 lg:grid-cols-2 gap-4">
            <div className="lg:w-100">
              
              <div className="mb-2">
                <strong>Native Name:</strong> {nativeName}
              </div>
              <div className="mb-2">
                <strong>Population:</strong> {population}
              </div>
              <div className="mb-2">
                <strong>Region:</strong> {c.region}
              </div>
              <div className="mb-2">
                <strong>Sub Region:</strong> {c.subregion}
              </div>
              <div className="mb-2">
                <strong>Capital:</strong> {c.capital ? c.capital[0] : "N/A"}
              </div>
            </div>
            <div className="lg:w-70">
              <div className="mb-2">
                <strong>Top Level Domain:</strong> {tld}
              </div>
              <div className="mb-2">
                <strong>Currencies:</strong> {currencies}
              </div>
              <div className="mb-2">
                <strong>Languages:</strong> {languages}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <strong>Border Countries:</strong>

            <div className="flex gap-2 flex-wrap mt-2">
              {borderCountries.length > 0 ? (
                borderCountries.map((b, i) => (
                  <div
                    key={i}
                    className={
                      darkMode
                        ? "bg-[hsl(209,23%,22%)] px-3 py-1 rounded text-white"
                        : "bg-white px-3 py-1 rounded text-black shadow-2xl"
                    }
                  >
                    {b}
                  </div>
                ))
              ) : (
                <span>None</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetail;
