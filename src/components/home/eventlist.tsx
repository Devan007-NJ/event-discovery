import Image from "next/image";
import Link from "next/link";
import { Event } from "../../types/events";

interface EventListItemProps {
  event: Event;
}

export function EventListItem({ event }: EventListItemProps) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="grid grid-cols-[140px_180px_1fr] items-center gap-6 py-6
                 border-b border-black/10 last:border-b-0 hover:opacity-80 transition-opacity"
    >
      <div>
        <p className="text-lg font-bold leading-tight text-black">{event.day}</p>
        <p className="text-lg font-bold leading-tight text-black">{event.date}</p>
        <p className="text-xs text-black/60 mt-1">• {event.price}</p>
      </div>

      <div className="relative w-full aspect-[3/2] overflow-hidden rounded-sm bg-black/5">
        <Image
          src={event.posterImage}
          alt={event.title}
          fill
          sizes="180px"
          className="object-cover"
        />
      </div>

      <div>
        <p className="text-lg font-bold leading-snug text-black">{event.title}</p>
        <p className="text-sm text-black/70 mt-1">
          At <span className="italic">{event.venue}</span>
        </p>
      </div>
    </Link>
  );
}

