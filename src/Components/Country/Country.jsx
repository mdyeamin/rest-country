import { useState } from "react";
import "./country.css";
const Country = ({ country,handleSelectedCountries }) => {
    
  const [selected, setSelected] = useState(false);
  // console.log(country);
  const handleSelect = () => {
    setSelected(true);

    // selected && setSelected(false);
    setSelected(!selected)
    // console.log(country);
    
    handleSelectedCountries(country)
  };
  return (
    <div className={`country ${selected? "visited": ""}`}>
      <h3>{country.name.common}</h3>
      <img src={country.flags.flags?.png} alt={country.flags.flags.alt} />
      <button onClick={handleSelect} className="counter">
        {selected ? "Visited" : "No Visited"}
      </button>
    </div>
  );
};

export default Country;
