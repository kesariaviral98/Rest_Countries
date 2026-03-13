import Card from "./Card";

const CardsContainer = ({ countries, darkMode }) => {
  return (
    <div
      className={
        darkMode
          ? "bg-[hsl(207,26%,17%)] flex flex-wrap justify-center pt-10 gap-20 lg:p-30"
          : "bg-[hsl(0,0%,98%)] flex flex-wrap justify-center pt-10 gap-20 lg:p-30"
      }
    >
      {countries.map((c, i) => {
        return (
          <Card
            key={i}
            img={c.flags.png}
            name={c.name.common}
            population={c.population}
            region={c.region}
            capital={c.capital[0]}
            darkMode={darkMode}
          />
        );
      })}
    </div>
  );
};

export default CardsContainer;
