import { ArrowUpRight, BookOpen, FileText, Play, ShoppingBag, StickyNote } from "lucide-react";
import type { ReadingMaterial } from "../../data/mockData";

type ReadingMaterialsProps = {
  materials: ReadingMaterial[];
};

export function ReadingMaterials({ materials }: ReadingMaterialsProps) {
  return (
    <section
      aria-labelledby="materiales-lectura"
      className="rounded-[4px] border border-border bg-surface p-6 sm:p-8"
    >
      <div className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Materiales
        </p>
        <h2 id="materiales-lectura" className="mt-3 font-serif text-4xl leading-[1.02] sm:text-5xl">
          Para acompañar la lectura
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-muted">
          Enlaces, contexto y notas para preparar la conversación del club.
        </p>
      </div>

      <div className="mt-4 grid gap-3">
        {materials.map((material) => {
          const isAnchor = material.href.startsWith("#");
          const Icon = materialIcons[material.type] ?? FileText;
          const content = (
            <>
              <span className="mt-1 inline-flex size-10 shrink-0 items-center justify-center border border-border text-muted transition-colors group-hover:border-foreground group-hover:text-foreground">
                <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {material.type}
                </span>
                <span className="mt-2 block font-serif text-3xl leading-tight text-foreground">
                  {material.title}
                </span>
                <span className="mt-3 block leading-7 text-muted">
                  {material.description}
                </span>
              </span>
              {!isAnchor ? (
                <span className="mt-1 inline-flex size-9 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-foreground">
                  <ArrowUpRight aria-hidden="true" size={17} />
                </span>
              ) : null}
            </>
          );

          return isAnchor ? (
            <div
              className="group flex gap-4 border border-transparent px-3 py-4 transition-colors hover:border-border hover:bg-background/60 sm:px-4"
              key={material.id}
            >
              {content}
            </div>
          ) : (
            <a
              className="group flex gap-4 border border-transparent px-3 py-4 transition-colors hover:border-border hover:bg-background/60 sm:px-4"
              href={material.href}
              key={material.id}
              rel="noreferrer"
              target="_blank"
            >
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}

const materialIcons = {
  Artículo: FileText,
  Compra: ShoppingBag,
  Video: Play,
  Contexto: BookOpen,
  Nota: StickyNote,
};
