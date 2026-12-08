import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { divasyaAdventures, type AdventureDestination } from "./divasya-adventures";
import { WorldMotion } from "./WorldMotion";

export function AdventureWorldNav({ onAdventure }: { onAdventure: (destination: AdventureDestination) => void }) {
  return (
    <nav className="adventure-worlds" aria-label="Explore Divasya Kids">
      {divasyaAdventures.map((adventure) => (
        <Button key={adventure.id} type="button" variant="ghost" className={`adventure-entrance adventure-entrance--${adventure.id}`} onClick={() => onAdventure(adventure.destination)}>
          <img className="adventure-entrance__image" src={adventure.image} alt="" aria-hidden="true" width={1440} height={1024} />
          <span className="adventure-entrance__spark-trail" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="adventure-entrance__veil" aria-hidden="true" />
          <WorldMotion theme={adventure.id} />
          <span className="adventure-entrance__copy">
            <span className="adventure-entrance__label">{adventure.label}</span>
            <span className="adventure-entrance__title">{adventure.title}</span>
            <span className="adventure-entrance__subtitle">{adventure.subtitle}</span>
          </span>
          <span className="adventure-entrance__go"><ArrowUpRight size={19} aria-hidden="true" /></span>
        </Button>
      ))}
    </nav>
  );
}