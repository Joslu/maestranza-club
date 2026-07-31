import { useEffect, useState } from "react";
import { getReadingPercentage } from "../../data/mockData";
import { Button } from "../ui/Button";
import { ProgressTrack } from "../ui/ProgressTrack";

type PersonalProgressProps = {
  currentPage: number;
  totalPages: number;
  onProgressChange: (page: number) => void;
};

export function PersonalProgress({
  currentPage,
  totalPages,
  onProgressChange,
}: PersonalProgressProps) {
  const [pageInput, setPageInput] = useState(String(currentPage));
  const [message, setMessage] = useState("");
  const numericPage = Number(pageInput);
  const isValid =
    pageInput.trim() !== "" && Number.isInteger(numericPage) && numericPage >= 0 && numericPage <= totalPages;
  const displayedPage = isValid ? numericPage : currentPage;
  const percentage = getReadingPercentage(displayedPage, totalPages);

  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      setMessage(`Ingresa una página entre 0 y ${totalPages}.`);
      return;
    }

    onProgressChange(numericPage);
    setMessage("Progreso guardado en este prototipo.");
  }

  return (
    <section className="rounded-[4px] border border-border bg-surface p-5 sm:p-7" aria-labelledby="progreso-personal">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Tu progreso</p>
          <h2 id="progreso-personal" className="mt-3 font-sans text-3xl font-semibold leading-tight sm:text-4xl">
            Página {displayedPage} de {totalPages}
          </h2>
        </div>
        <p className="font-sans text-4xl font-semibold">{percentage}%</p>
      </div>
      <div className="mt-5">
        <ProgressTrack
          animate
          label={`Tu avance es ${percentage} por ciento`}
          percentage={percentage}
        />
      </div>
      <form className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-semibold" htmlFor="current-page">
              Página actual
          </label>
          <input
            className="mt-2 h-11 w-full rounded-[3px] border border-border bg-background px-3 text-foreground focus-visible:outline-accent"
            id="current-page"
            inputMode="numeric"
            max={totalPages}
            min={0}
            onChange={(event) => {
              setPageInput(event.target.value);
              setMessage("");
            }}
            type="number"
            value={pageInput}
          />
          {!isValid && pageInput.trim() !== "" ? (
            <p className="mt-2 text-sm text-accent-hover">Ingresa una página entre 0 y {totalPages}.</p>
          ) : null}
        </div>
        <Button className="self-end" fullWidth type="submit">
          Guardar progreso
        </Button>
      </form>
      {message ? <p className="mt-4 text-sm text-muted" role="status">{message}</p> : null}
      <p className="sr-only">El porcentaje calculado para el campo actual es {percentage}%.</p>
    </section>
  );
}
