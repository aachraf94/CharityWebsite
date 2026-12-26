import { Field, TextArea } from "./ui";

export function DonorFields() {
  return (
    <>
      <Field label="Nom complet" name="donorName" autoComplete="name" required maxLength={100} />
      <Field label="E-mail" name="donorEmail" type="email" autoComplete="email" required />
      <TextArea label="Message (facultatif)" name="message" rows={2} maxLength={500} />
    </>
  );
}

export const pledgeIntro =
  "Vous faites une promesse de don : aucun paiement n'est demandé en ligne. L'association la confirme à la réception.";
