import TourPage from "@/components/TourPage";
import { KAZBEGI_TOUR } from "@/data/tours";

export const metadata = {
  title: "Kazbegi Group Tour — ApexQuests",
  description:
    "Join a small group for a full-day journey to Kazbegi — Ananuri Fortress, Gudauri, Gergeti Trinity Church, and Mt. Kazbek views. From $89/person.",
};

export default function KazbegiGroupTour() {
  return <TourPage tour={KAZBEGI_TOUR} variant="group" />;
}