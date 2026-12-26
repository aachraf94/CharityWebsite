/** Photos an administrator can choose for a need, an event or a post. */
export const photos = {
  volunteers: "Des bénévoles distribuent de l'eau",
  collection: "Des bénévoles préparent des cartons",
  sharing: "Des enfants reçoivent un repas",
  giving: "Une main tend un cœur",
  "donation-box": "Une boîte de dons",
  hearts: "Des bonbons en forme de cœur",
  child: "Une enfant devant sa maison",
  children: "Trois enfants devant une tente",
} as const;

export type Photo = keyof typeof photos;
export const photoKeys = Object.keys(photos) as [Photo, ...Photo[]];

export function getPhoto(key: string) {
  const photo = key in photos ? (key as Photo) : "volunteers";
  return { src: `/images/photos/${photo}.webp`, alt: photos[photo] };
}
