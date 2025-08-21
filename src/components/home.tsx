// Home Page — Full beginner-friendly walkthrough using useState + useEffect
// GOAL: Fetch a list of countries, let the user select one, and then fetch holidays for that country.
// WHAT YOU'LL LEARN: (1) useState to store component state; (2) useEffect for side effects; (3) Thinking in React — data flow from top to bottom; (4) Breaking down the UI into reusable components.



/*
THINKING PROCESS FOR BEGINNERS:

1) Identify the *data* your UI needs.
   - Countries (for dropdown)
   - Selected country code
   - Holidays for that country

2) Decide who should own that data.
   - Home component owns all of it, because both CountryDropdown and HolidayList depend on it.

3) Create state variables with useState.
   - Start with empty arrays for data you fetch from APIs.
   - Give sensible defaults (e.g., 'NL') so something is selected at first.

4) Figure out when to fetch data.
   - Countries: once on page load → useEffect with []
   - Holidays: whenever selectedCountry changes → useEffect with [selectedCountry]

5) Implement the fetching logic.
   - Call API helper (getCountries/getHolidays), which returns a Promise.
   - When resolved, update state → triggers re-render.

6) Render child components with props.
   - Pass down exactly what each child needs, nothing more.

7) Controlled component loop:
   - User picks country in CountryDropdown → calls onChange → updates selectedCountry in Home → useEffect triggers → fetch new holidays → update holidays state → HolidayList shows them.

This pattern — store state at the top, pass it down, update via callbacks — is the heart of "Thinking in React".
*/











import React, { useEffect, useState } from "react";
import CountryDropdown from "@/components/dropdown";
import { HolidayList } from "@/components/holidayList";
import { getCountries, getHolidays } from "@/api/http";
import { type Country, type Holiday } from "@/types/openHoldays";

const Home: React.FC = () => {
    //state management
  const [countries, setCountries] = useState<Country[]>([]); //dropdown options
  const [selectedCountry, setSelectedCountry] = useState("NL"); //current selection
  const [holidays, setHolidays] = useState<Holiday[]>([]); //holidays list

  //loading states separated for each item so ui can handle them separately
  const [loading, setLoading] = useState({
    countries: false,
    holidays: false,
  });

  //error message for user
  const [error, setError] = useState<string | null>(null);


  //fetch countries once (on page load)
  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(prev => ({ ...prev, countries: true }));// show countries loader 
      setError(null);// reset any old users
      try {
        const data = await getCountries(); // api call 
        setCountries(data); //update state - rerender dropdown
      } catch (err) {
        console.error("Failed to fetch countries:", err);
        setError("Failed to load countries. Please try again later.");
      } finally {
        setLoading(prev => ({ ...prev, countries: false })); //stop loading
      }
    };

    fetchCountries();
  }, []); // run only once after first render 



  //fetch holidays when country changes

  useEffect(() => {
    const fetchHolidays = async () => {
      if (!selectedCountry) return; //guard clause if no selection
      
      setLoading(prev => ({ ...prev, holidays: true })); // show holiday loader
      setError(null);// reset error
      try {
        const year = new Date().getFullYear(); //always current year 
        const data = await getHolidays(selectedCountry, year);
        setHolidays(data);
      } catch (err) {
        console.error("Failed to fetch holidays:", err);
        setError("Failed to load holidays. Please try again later.");
      } finally {
        setLoading(prev => ({ ...prev, holidays: false })); //stop loader
      }
    };

    fetchHolidays();
  }, [selectedCountry]); //run everytime user selects new country



  //render ui

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">National Holidays</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Country
        </label>
        {loading.countries ? (
          <div className="border p-2 rounded bg-gray-100 text-gray-500">
            Loading countries...
          </div>
        ) : (
          <CountryDropdown
            countries={countries}
            selectedCountry={selectedCountry}
            onChange={setSelectedCountry}
          />
        )}
      </div>

      {loading.holidays ? (
        <div className="text-center py-8">Loading holidays...</div>
      ) : (
        <HolidayList holidays={holidays} />
      )}
    </div>
  );
};

export default Home;