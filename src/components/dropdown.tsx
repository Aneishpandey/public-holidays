
// import React from "react";
// import { type Country } from "@/types/openHoldays";

// interface Props {
//     countries: Country[];
//     selectedCountry: string;
//     onChange: (code: string) => void;
// }


// const countryDropDown: React.FC<Props> = ({countries, selectedCountry, onChange}) => {
//     return (
//         <select
//         className=""
//         value="selectedCountry"
//         onChange=((e) => onchange(e.target.value))
//         >

    

//         (countries.map((country) => (
//             <option key={country.countryCode} value="country.countryCode">
//                 {country.name}
//             </option>
//         )))

//         </select>
//     );
// };


// export default countryDropDown;


import React from "react";
import { type Country } from "@/types/openHoldays";

interface Props {
  countries: Country[];
  selectedCountry: string;
  onChange: (code: string) => void; //function to call when selection changes 
}

const Dropdown: React.FC<Props> = ({ 
  countries, 
  selectedCountry, 
  onChange 
}) => {
    // helper to get english display name for a country
    // the api return multiple names in different languages , so we find "EN"
  const getEnglishName = (country: Country) => {
    return country.name.find(n => n.language === "EN")?.text || country.isoCode;
  };

  return (
    <select
      className="border p-2 rounded w-full"
      value={selectedCountry}
      onChange={(e) => onChange(e.target.value)}
    >
      {countries.map((country) => (
        <option key={country.id} value={country.isoCode}>
          {getEnglishName(country)}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;