import Image from "next/image";
import Hero from "../components/home/hero";
import EventList from "../components/home/explorehome";
import SmoothScroll from "../components/ui/smoothscroll";

export default function Home() {
  return (
    <SmoothScroll>
      <Hero />
      <EventList />
    </SmoothScroll>
  );
}
