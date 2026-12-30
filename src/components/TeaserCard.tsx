import { CREATURES } from "@/art/creatures";
import { PixelSprite } from "@/components/PixelSprite";
import { teaser } from "@/data/teaser";

export function TeaserCard() {
  return (
    <article
      data-teaser-card=""
      className="flex h-full flex-col justify-between gap-4 border-[3px] border-[var(--pixel-line)] bg-[#0b0913] p-5 text-[#cfc8e0] shadow-[4px_4px_0_var(--pixel-line)]"
    >
      <span className="sr-only">Undisclosed project</span>

      <div className="space-y-2">
        <h3 className="font-pixel text-xl tracking-normal">{teaser.label}</h3>
        <p className="text-sm leading-relaxed">{teaser.hint}</p>
      </div>

      <div className="-mb-5 flex justify-center" aria-hidden="true">
        <PixelSprite sprite={CREATURES.unknown} scale={4} solid="#262b44" />
      </div>
    </article>
  );
}
