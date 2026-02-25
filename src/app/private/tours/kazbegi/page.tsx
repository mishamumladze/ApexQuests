import TourPage from "@/components/TourPage";
import { KAZBEGI_TOUR } from "@/data/tours";

export const metadata = {
  title: "Kazbegi Private Tour — ApexQuests",
  description:
    "Your private guide, your pace, your Kazbegi. Exclusive full-day private tour to Ananuri, Gudauri, and Gergeti Trinity Church. From $299/group.",
};

export default function KazbegiPrivateTour() {
  return <TourPage tour={KAZBEGI_TOUR} variant="private" />;
}