export type Reading = {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  coverUrl?: string;
  meetingAt: string;
  location: string;
  description: string;
};

export type MemberProgress = {
  id: string;
  name: string;
  initials: string;
  currentPage: number;
};

export const currentReading: Reading = {
  id: "el-concepto-de-la-angustia",
  title: "El concepto de la angustia",
  author: "Søren Kierkegaard",
  totalPages: 220,
  coverUrl: "/images/current-reading-cover.webp",
  meetingAt: "31 de enero, 4:00 p. m.",
  location: "Casa del Árbol, Tlaxcala",
  description:
    "Una lectura para detenernos en la libertad, el vértigo de elegir y las preguntas que aparecen cuando se lee con otros.",
};

export const memberProgress: MemberProgress[] = [
  { id: "ana", name: "Ana", initials: "A", currentPage: 158 },
  { id: "luis", name: "Luis", initials: "L", currentPage: 119 },
  { id: "jose-luis", name: "José Luis", initials: "JL", currentPage: 84 },
  { id: "maria", name: "María", initials: "M", currentPage: 48 },
  { id: "carlos", name: "Carlos", initials: "C", currentPage: 33 },
];

export function getReadingPercentage(currentPage: number, totalPages: number) {
  if (totalPages <= 0) {
    return 0;
  }

  const boundedPage = Math.min(Math.max(currentPage, 0), totalPages);
  return Math.round((boundedPage / totalPages) * 100);
}
