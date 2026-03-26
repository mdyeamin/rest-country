import { use, useState } from "react";
import "./countries.css";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const [selectedCountries, setSelectedCountries] = useState([]);
  const countries = use(countriesPromise);

  const handleSelectedCountries = (country) => {
    // console.log("selected Country", country);
    // const totalSelectedCountries = [...selectedCountries, country];
    if (!selectedCountries.includes(country)) {
      setSelectedCountries([...selectedCountries, country]);
    } else {
      const remove = selectedCountries.filter((c) => c !== country);
      setSelectedCountries(remove);
    }

    // setSelectedCountries.push(totalSelectedCountries)
  };

  return (
    <div className="countries-container">
      <h2>All Countries: {countries.countries.length}</h2>
      <h3>Who Countries i visited: {selectedCountries.length}</h3>
      <div className="visited-countries">
        {selectedCountries.map((visitedCountry) => {
        console.log(visitedCountry.name.common);

        return (
         
            <div className="visited-country">
              <h4>{visitedCountry.name.common}</h4>
              <img src={visitedCountry.flags.flags.svg} alt="" />
            </div>
          
        );
      })}
      </div>
      <div className="countries">
        {countries.countries.map((country) => {
          return (
            <Country
              key={country.ccn3.ccn3}
              country={country}
              handleSelectedCountries={handleSelectedCountries}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Countries;
