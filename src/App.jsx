import "./App.css";
import Countries from "./Components/Countries/Countries";

const fetchCountries = async () => {
  const countries = fetch("https://openapi.programming-hero.com/api/all");
  return (await countries).json();
};
const countriesPromise = fetchCountries()

function App() {
  return (
    <>
      <Countries countriesPromise={countriesPromise}/>
    </>
  );
}

export default App;
