# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration


🗓️ Build a Public Holidays App (from zero to working)

You’ll learn how to think and how to code like a front‑end dev with 20+ years of experience. We’ll:

Plan the app before touching the keyboard.

Set up Vite + React + TypeScript + Tailwind.

Fetch countries and public holidays from OpenHolidays API.

Use React hooks (useState, useEffect, useMemo) correctly.

Organize files the way professionals do.

Write readable, commented, production‑style code.

By default, we show The Netherlands (NL) and the current year.

0) What we’re building (scope)

Main screen

A dropdown of countries.

A list of public holidays for the selected country in the current year.

1) Think before you code (professional mindset)

When I build UI, I ask three questions:

What state do I need?

countries: array of Country items for the dropdown.

selectedCountry: country code like "NL" (defaults to NL).

holidays: array of Holiday items.

loading + error: for network requests.

year: current year (derived once on load).

When should that state change?

When the app loads → fetch countries.

After countries load (or when user changes selection) → fetch holidays for [selectedCountry, year].

Where should the state live?

selectedCountry, holidays, loading, error live in App (top level), because multiple child components need them.

countries also in App and passed down to CountrySelect.

This planning tells us where to put useState and when to run useEffect.



Project structure


src/
  api/
    http.ts              # axios instance (base URL, common headers)
    openHolidays.ts      # functions that call the OpenHolidays API
  components/
    CountrySelect.tsx    # dropdown component
    HolidaysList.tsx     # list of holidays component
    Spinner.tsx          # tiny loading indicator
    ErrorMessage.tsx     # reusable error UI
  hooks/
    usePublicHolidays.ts # (optional) custom hook Example (kept simple here)
  types/
    openholidays.ts      # TypeScript interfaces for API responses
  utils/
    dates.ts             # date helpers for formatting
    i18n.ts              # pick localized text (en → fallback)
  App.tsx
  main.tsx
  index.css

















1. How to Approach This App

Before writing code, I always ask myself:

What’s the data flow? → Countries list → user picks a country → show holidays.

What states do I need?

countries → from API

selectedCountry → from user selection

holidays → from API after country chosen

loading → tells me when to show spinners

error → tells me when to show messages

When do things happen?

On first render → fetch countries

When user changes country → fetch holidays

2. The API Layer (api/http.ts)
const API_BASE = "https://openholidaysapi.org";


Thinking:
Put the base URL in one place so I don’t have to rewrite it everywhere. If API changes, I update one line.

export const getCountries = async (): Promise<Country[]> => {
  try {
    const response = await axios.get(`${API_BASE}/Countries`, {
      params: { languageIsoCode: "EN" },
      headers: { Accept: "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching countries:", error);
    throw error;
  }
};


Thinking:

params → cleaner and less error-prone than string concatenation.

Always specify languageIsoCode: "EN" so we get English names.

try/catch → logs issues and lets the UI decide what to do.

throw error → don't swallow it; the caller must know something failed.

3. Country Dropdown (components/Dropdown.tsx)
const getEnglishName = (country: Country) =>
  country.name.find((n) => n.language === "EN")?.text || country.isoCode;


Thinking:

API gives multiple language names → I search for English.

Use optional chaining (?.) to avoid runtime crashes if find fails.

Fallback to ISO code if no English name is found.

<select
  value={selectedCountry}
  onChange={(e) => onChange(e.target.value)}
>
  {countries.map((c) => (
    <option key={c.id} value={c.isoCode}>
      {getEnglishName(c)}
    </option>
  ))}
</select>


Thinking:

Controlled component → value comes from selectedCountry.

onChange → pushes new value up to parent via onChange prop.

key={c.id} → helps React track items efficiently.

4. Holiday List (components/HolidayList.tsx)


const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });


Thinking:

Raw dates are ugly → always format for humans.

Keep formatting in a helper so JSX stays clean.

holidays.map((holiday) => {
  const name =
    holiday.name.find((n) => n.language === "EN")?.text || "Unnamed Holiday";
  return (
    <li key={holiday.id}>
      <strong>{name}</strong>
      {formatDate(holiday.startDate)} - {formatDate(holiday.endDate)}
    </li>
  );
});


Thinking:

Always fallback if data is missing (prevents undefined showing in UI).

key={holiday.id} → stable rendering in lists.

Show date ranges since holidays have start & end.

5. The Home Page (pages/Home.tsx)
State Setup
const [countries, setCountries] = useState<Country[]>([]);
const [selectedCountry, setSelectedCountry] = useState("NL");
const [holidays, setHolidays] = useState<Holiday[]>([]);
const [loading, setLoading] = useState({ countries: false, holidays: false });
const [error, setError] = useState<string | null>(null);


Thinking:

countries → stores dropdown options.

selectedCountry → starts with "NL" (Netherlands) so UI isn't empty.

holidays → stores the results for the chosen country.

loading → object with flags for different data sources (countries & holidays).

error → holds the latest error message.

Effect 1: Fetch Countries Once
useEffect(() => {
  const fetchCountries = async () => {
    setLoading((prev) => ({ ...prev, countries: true }));
    setError(null);
    try {
      const data = await getCountries();
      setCountries(data);
    } catch {
      setError("Failed to load countries.");
    } finally {
      setLoading((prev) => ({ ...prev, countries: false }));
    }
  };
  fetchCountries();
}, []);


Thinking:

Empty dependency array → run only once after first render.

Show loading spinner while fetching.

If it fails → set an error message for UI to show.

Always stop loading in finally.

Effect 2: Fetch Holidays When Country Changes
useEffect(() => {
  const fetchHolidays = async () => {
    if (!selectedCountry) return;
    setLoading((prev) => ({ ...prev, holidays: true }));
    setError(null);
    try {
      const year = new Date().getFullYear();
      const data = await getHolidays(selectedCountry, year);
      setHolidays(data);
    } catch {
      setError("Failed to load holidays.");
    } finally {
      setLoading((prev) => ({ ...prev, holidays: false }));
    }
  };
  fetchHolidays();
}, [selectedCountry]);


Thinking:

Dependency array → runs whenever selectedCountry changes.

Guard clause → do nothing if no country selected.

Same pattern: loading → fetch → set state → handle errors.

Rendering Logic
{error && <div>{error}</div>}
{loading.countries ? (
  <div>Loading countries...</div>
) : (
  <CountryDropdown
    countries={countries}
    selectedCountry={selectedCountry}
    onChange={setSelectedCountry}
  />
)}
{loading.holidays ? (
  <div>Loading holidays...</div>
) : (
  <HolidayList holidays={holidays} />
)}


Thinking:

Error-first → if there’s an error, user sees it before anything else.

Conditional rendering → show loading messages if still fetching.

Pass onChange directly to setSelectedCountry since they match signatures.

6. The Mental Flow of the App
Render → useEffect #1 → fetchCountries() → setCountries()
       ↓
User selects a country → setSelectedCountry(newCode)
       ↓
useEffect #2 sees change → fetchHolidays() → setHolidays()
       ↓
HolidayList re-renders with new data