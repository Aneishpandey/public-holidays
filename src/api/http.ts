import axios from "axios";
import type { Country, Holiday } from "@/types/openHoldays";



//Centralized base Url for the api 
// if the the api changes the domaain , we only change this line
const API_BASE = "https://openholidaysapi.org";


//fetch all list of countries from the api . 
export const getCountries = async (): Promise<Country[]> => {
  try {
    //get request to countries endpoint .
    const response = await axios.get(`${API_BASE}/Countries`, {

        // query parameters we only want result in english . 
      params: {
        languageIsoCode: "EN",
      },
      // tells the server we wanted the json back. 
      headers: {
        "Accept": "application/json",
      },
    });

    //return parsed json data
    return response.data;
  } catch (error) {
    //log for debugging (dev tools)
    console.error("Error fetching countries:", error);
    //rethrow so the calling component can handle it . 
    throw error;
  }
};

//fetching public holidays for a given country + year

export const getHolidays = async (
  countryCode: string,
  year: number
): Promise<Holiday[]> => {
  try {
    const response = await axios.get(`${API_BASE}/PublicHolidays`, {
      params: {
        countryIsoCode: countryCode,
        validFrom: `${year}-01-01`, //start of the year
        validTo: `${year}-12-31`, //end of the year 
        languageIsoCode: "EN", //english only
      },
      headers: {
        "Accept": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching holidays:", error);
    throw error;
  }
};








//Alternative


//Note for this type.ts is slightly different


// import axios from 'axios';

// // We create one axios instance for the whole app.
// // If tomorrow we must add headers or auth, we do it here once.
// export const http = axios.create({
//   baseURL: 'https://openholidaysapi.org',
//   // The API returns JSON; axios parses it automatically.
//   headers: {
//     Accept: 'application/json',
//   },
//   // withCredentials: false, // uncomment if you ever need cookies
// });

// Create src/api/openHolidays.ts

// // src/api/openHolidays.ts
// import { http } from './http';
// import type { Country, PublicHoliday } from '../types/openholidays';

// /**
//  * Get the list of supported countries.
//  * API: GET /Countries
//  */
// export async function getCountries(signal?: AbortSignal): Promise<Country[]> {
//   const res = await http.get<Country[]>('/Countries', { signal });
//   return res.data;
// }

// /**
//  * Get public holidays for a country between two dates (max range is 3 years per API docs).
//  * API: GET /PublicHolidays?countryIsoCode=NL&validFrom=2025-01-01&validTo=2025-12-31&languageIsoCode=en
//  */
// export async function getPublicHolidays(
//   params: {
//     countryIsoCode: string; // e.g. 'NL'
//     validFrom: string;      // 'YYYY-MM-DD'
//     validTo: string;        // 'YYYY-MM-DD'
//     languageIsoCode?: string; // e.g. 'en'
//   },
//   signal?: AbortSignal,
// ): Promise<PublicHoliday[]> {
//   const res = await http.get<PublicHoliday[]>('/PublicHolidays', {
//     params,
//     signal,
//   });
//   return res.data;
// }