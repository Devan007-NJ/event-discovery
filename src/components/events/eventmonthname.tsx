import { Event } from "@/types/event";
import { EventListItem } from "@/components/events/EventListItem";

interface EventMonthSectionProps {
  month: string;
  events: Event[];
}

export function EventMonthSection({ month, events }: EventMonthSectionProps) {
  return (
    <section className="mb-16">
      <h2 className="text-6xl font-black tracking-tight text-black mb-3 uppercase">{month}</h2>
      <div className="h-[3px] bg-blue-600 w-full mb-2" />
      <div>
        {events.map((event) => (
          <EventListItem key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}