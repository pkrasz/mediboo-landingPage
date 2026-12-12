import {
  GuideA,
  GuideArticle,
  GuideFaq,
  GuideFooter,
  GuideH2,
  GuideH3,
  GuideList,
  GuideP,
  GuideTable,
  guideUrl,
  type GuideMeta,
} from "@/components/Guide";
import { GuideAppStoreButton, GuideDownloadButton } from "@/components/GuideLinks";
import { createPageMetadata } from "@/lib/metadata";

// Copy: mediboo-growth/seo/guides-wave1/copy-wave1.md, Page 1 (approved by Paweł 10.12.2026). Do not edit the text here
// without the Growth team; medical statements are sourced from the AAP.
const GUIDE_ID = "printable-medication-log";
const PDF_PATH = "/printables/mediboo-medication-log-kids-letter.pdf";

const meta: GuideMeta = {
  path: "/guides/printable-medication-log/",
  title: "Free Printable Medication Log for Kids (PDF) | MediBoo",
  headline: "Printable medication log for kids",
  description:
    "A free one-page medicine log for kids: time, medicine, amount and who gave it. Print it for the fridge, or keep the same log in the MediBoo app.",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
};

export const metadata = createPageMetadata({
  title: meta.title,
  description: meta.description,
  canonical: guideUrl(meta),
  locale: "en",
  openGraph: true,
  ogType: "article",
});

export default function PrintableMedicationLogPage() {
  return (
    <GuideArticle meta={meta}>
      <GuideP>
        {`When a child is sick, two adults share one bottle of medicine across a long night. By 3 a.m. nobody is sure whether the last dose was at 10 or at midnight, or whether your partner already gave one before you got home.`}
      </GuideP>
      <GuideP>
        {`This one-page log fixes that. Print it, put it on the fridge with a pen next to it, and write one line every time a medicine goes in.`}
      </GuideP>
      <div>
        <GuideDownloadButton guideId={GUIDE_ID} href={PDF_PATH} label="Download the medication log (PDF, US Letter)" />
      </div>
      <GuideP small>{`Free, no email needed. It prints fine in black and white.`}</GuideP>

      <GuideH2>{`What's on the sheet`}</GuideH2>
      <GuideH3>At the top</GuideH3>
      <GuideList>
        <li>{`Your child's name, weight with the date you weighed them, and allergies.`}</li>
        <li>{`Phone numbers for your pediatrician and pharmacy, so they're on the fridge when you need them.`}</li>
        <li>
          {`A box for the instructions you were given. If the doctor, the pharmacist or the label says how much and how often, copy it there word for word. The AAP also suggests writing down the instructions you get.`}
        </li>
      </GuideList>
      <GuideH3>One line per dose</GuideH3>
      <GuideTable
        head={["Column", "What to write"]}
        rows={[
          ["Date and time", "The clock time the medicine was given."],
          [
            "Medicine",
            "The name and strength exactly as printed on the label. Infant and children's versions of the same medicine can differ.",
          ],
          ["Amount", "What you measured, in mL, with the dosing tool that came with the medicine."],
          ["Given by", "Initials. This is the column that stops a double dose when two people take turns."],
          ["Notes", "Spat some out, fell asleep before finishing, anything you'd want to remember."],
        ]}
      />

      <GuideH2>How to use it</GuideH2>
      <GuideList ordered>
        <li>
          <strong>Look at the last line before you give anything.</strong> {`If someone else is home, ask them too.`}
        </li>
        <li>
          <strong>Read the label every time.</strong>{" "}
          {`The AAP's advice is to read it before each dose, including for medicines you've used before.`}
        </li>
        <li>
          <strong>Measure with the dosing tool from the box.</strong>{" "}
          {`Syringes, droppers and cups are made for that medicine. A kitchen spoon is not a measuring tool (AAP).`}
        </li>
        <li>
          <strong>Start a new sheet for each illness.</strong>{" "}
          {`Take it to the appointment, so "what has she had, and when?" has an answer on paper.`}
        </li>
      </GuideList>

      <GuideH2>Paper or phone?</GuideH2>
      <GuideP>
        {`Paper works, and many families stick with it. It does stop working when the sheet stays on the fridge while you're at the pediatrician's office, or when one parent is at work and the other is at home.`}
      </GuideP>
      <GuideP>
        {`MediBoo is the same log on your phone. Each dose is saved with its time. Reminders follow the schedule you set from your doctor's instructions. The full history is ready when you see the pediatrician. With Family Space (MediBoo Pro and a free account), the other parent sees each entry on their own phone.`}
      </GuideP>
      <div>
        <GuideAppStoreButton guideId={GUIDE_ID} campaign="web-guide-med-log" />
      </div>

      <GuideH2>Questions</GuideH2>
      <GuideFaq
        items={[
          {
            question: "Is the log really free?",
            answer: "Yes. Download it and print as many copies as you need. No sign-up.",
          },
          {
            question: "Can I use it for an adult or for more than one child?",
            answer: "Yes, the columns work for anyone. Use one sheet per person so entries don't get mixed up.",
          },
          {
            question: "Does the log tell me how much medicine to give?",
            answer:
              "No. It only records what was given. For how much and how often, follow the label or your pediatrician's or pharmacist's instructions.",
          },
        ]}
      />

      <GuideFooter
        meta={meta}
        safetyNote={`This log is a record-keeping tool. It does not give medical advice and does not replace your pediatrician or pharmacist. In an emergency, call 911. If you think your child took too much medicine or the wrong one, call Poison Control at 1-800-222-1222.`}
        sources={
          <>
            American Academy of Pediatrics,{" "}
            <GuideA href="https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Using-Liquid-Medicines.aspx">
              Using Liquid Medicines
            </GuideA>{" "}
            (HealthyChildren.org); <GuideA href="https://www.poison.org/">Poison Control</GuideA>.
          </>
        }
      />
    </GuideArticle>
  );
}
