import { formatDateTime } from "@/lib/format";
import { CalendarIcon, PeopleIcon, PlaceIcon } from "./icons";

type Props = {
  event: { startsAt: Date; location: string; capacity: number; _count: { registrations: number } };
};

export function EventFacts({ event }: Props) {
  const left = Math.max(0, event.capacity - event._count.registrations);
  return (
    <ul className="space-y-2 font-semibold [&>li]:flex [&>li]:items-center [&>li]:gap-3">
      <li>
        <CalendarIcon /> {formatDateTime(event.startsAt)}
      </li>
      <li>
        <PlaceIcon /> {event.location}
      </li>
      <li>
        <PeopleIcon /> {left > 0 ? `${left} places restantes` : "Complet"}
      </li>
    </ul>
  );
}
