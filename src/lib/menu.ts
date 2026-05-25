export type MenuItem = {
  id: string;
  courseKey: string;
  descriptionKey: string;
};

export const defaultMenu: MenuItem[] = [
  {
    id: "primo",
    courseKey: "items.primo.course",
    descriptionKey: "items.primo.description",
  },
  {
    id: "frittura",
    courseKey: "items.frittura.course",
    descriptionKey: "items.frittura.description",
  },
  {
    id: "vino",
    courseKey: "items.vino.course",
    descriptionKey: "items.vino.description",
  },
  {
    id: "dolce",
    courseKey: "items.dolce.course",
    descriptionKey: "items.dolce.description",
  },
];
