import type { City } from "@/types";

export const cities: City[] = [
  { name: "Lucknow", areas: ["Hazratganj", "Gomti Nagar", "Aliganj", "Indira Nagar", "Chowk", "Alambagh"] },
  { name: "Delhi", areas: ["Connaught Place", "Saket", "Hauz Khas", "Karol Bagh", "Lajpat Nagar", "Dwarka"] },
  { name: "Mumbai", areas: ["Bandra", "Andheri", "Colaba", "Powai", "Dadar", "Juhu"] },
  { name: "Bengaluru", areas: ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield", "Jayanagar", "Malleshwaram"] },
  { name: "Hyderabad", areas: ["Banjara Hills", "Madhapur", "Jubilee Hills", "Gachibowli", "Secunderabad", "Charminar"] },
  { name: "Pune", areas: ["Koregaon Park", "Kothrud", "Baner", "Viman Nagar", "Camp", "Aundh"] },
  { name: "Kolkata", areas: ["Park Street", "Salt Lake", "Ballygunge", "Howrah", "New Town", "Gariahat"] },
  { name: "Jaipur", areas: ["C-Scheme", "Vaishali Nagar", "Malviya Nagar", "Mansarovar", "Bani Park", "Raja Park"] },
  { name: "Chandigarh", areas: ["Sector 17", "Sector 35", "Sector 22", "Manimajra", "Panchkula", "Mohali"] },
  { name: "Ahmedabad", areas: ["Navrangpura", "Satellite", "CG Road", "Maninagar", "Bopal", "Vastrapur"] },
];

export const DEFAULT_CITY = "Lucknow";
