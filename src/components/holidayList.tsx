
// interface Props {
//     holidays: Holiday[];
// }


// const  HolidayList: React.FC<Props> = ({holidays}) => {
//     return (
//         <ul className="mt-4">
//             {holidays.map((holiday, index) => (
//                 <li key={index} className="">
//                     <strong> {holiday.name[0]?.text}</strong> - {holiday.startDate}

//                 </li>
//             ))}
//         </ul>
//     )
// }


// export default HolidayList








// // 5) Demo usage — Parent component passing in hard-coded holiday data.
// impo

// const SAMPLE_HOLIDAYS: Holiday[] = [
//   { name: [{ text: "Independence Day" }], startDate: "2025-07-04" },
//   { name: [{ text: "Christmas" }], startDate: "2025-12-25" },
// ];

// export default function DemoHolidayListPage() {
//   return (
//     <main className="min-h-screen p-8 bg-gray-50">
//       <section className="bg-white p-6 rounded shadow max-w-md">
//         <h1 className="text-xl font-bold mb-4">Upcoming Holidays</h1>
//         <HolidayList holidays={SAMPLE_HOLIDAYS} />
//       </section>
//     </main>
//   );
// }

/*
STEP-BY-STEP THINKING:
1) Identify the data shape — what's a holiday? Name(s) + date.
2) Decide who owns the data — parent fetches/holds holidays, passes them down as props.
3) Create a component that accepts `holidays` and loops over them.
4) Render a semantic list (<ul> with <li>s) for accessibility.
5) Add styling for spacing and readability.
6) Use `key` to help React track each item.
7) Use optional chaining (?.) to avoid runtime errors when name array might be empty.
8) Keep the component dumb (no fetching, no state) so it's easy to reuse.
*/





import type { Holiday } from "@/types/openHoldays";

interface HolidayListProps {
  holidays: Holiday[];
}

export function HolidayList({ holidays }: HolidayListProps) {
    //format api  date strings into  human-readable-format
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <ul className="mt-4 space-y-2">
      {holidays.map((holiday) => {
        const englishName = holiday.name.find(n => n.language === "EN")?.text || "Unnamed Holiday";
        return (
          <li key={holiday.id} className="border p-4 rounded shadow-sm">
            <strong className="text-lg">{englishName}</strong>
            <div className="text-gray-600 mt-1">
              {formatDate(holiday.startDate)} - {formatDate(holiday.endDate)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}