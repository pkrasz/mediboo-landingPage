import {
  GuideA,
  GuideArticle,
  GuideFaq,
  GuideFooter,
  GuideH2,
  GuideList,
  GuideP,
  GuideTable,
  guideUrl,
  type GuideMeta,
} from "@/components/Guide";
import { GuideAppStoreButton, GuideDownloadButton } from "@/components/GuideLinks";
import { createPageMetadata } from "@/lib/metadata";

// Copy: mediboo-growth/seo/guides-wave1/copy-wave1.md, Page 2 (approved by Paweł 10.12.2026). Do not edit the text here
// without the Growth team; medical statements are sourced from the AAP and NHS.
const GUIDE_ID = "kids-fever-log";
const PDF_PATH = "/printables/mediboo-kids-fever-log-chart-letter.pdf";
const AAP_FEVER_AND_YOUR_BABY =
  "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Fever-and-Your-Baby.aspx";

const meta: GuideMeta = {
  path: "/guides/kids-fever-log/",
  title: "Kids Fever Log & Fever Chart: Free Printable | MediBoo",
  headline: "Kids fever log and chart (free printable)",
  description:
    "Track your child's fever hour by hour: time, temperature, thermometer type, medicine and symptoms. A free printable chart, or the same log in an app.",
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

export default function KidsFeverLogPage() {
  return (
    <GuideArticle meta={meta}>
      <GuideP>
        {`"She's had a fever since Tuesday" is where the pediatrician's questions begin. How high was it, and when? How did you measure it? What did you give her, and is she drinking?`}
      </GuideP>
      <GuideP>
        {`A fever log answers those questions, so you don't have to rebuild three nights from memory. This printable has two pages. Page 1 is a table for each reading. Page 2 is a chart where you plot the readings and see how the temperature moved over the days.`}
      </GuideP>
      <div>
        <GuideDownloadButton guideId={GUIDE_ID} href={PDF_PATH} label="Download the fever log and chart (PDF, US Letter)" />
      </div>
      <GuideP small>Free, no email needed.</GuideP>

      <GuideH2>What to write down each time</GuideH2>
      <GuideTable
        head={["Column", "Why it helps"]}
        rows={[
          [
            "Date and time",
            "Body temperature naturally changes through the day (AAP), so the time matters as much as the number.",
          ],
          ["Temperature (°F)", "Write the number right away, before you forget it."],
          [
            "Method",
            "Rectal, oral, ear, forehead or armpit. They aren't equally accurate (rectal is the most accurate, armpit the least, according to the AAP), so the method changes what a number means.",
          ],
          [
            "Medicine",
            <>
              {`Name, amount and time. If you also use our `}
              <GuideA href="/guides/printable-medication-log/">medication log</GuideA>
              {`, just write "see med log".`}
            </>,
          ],
          [
            "Drinking / diapers",
            "How much they drank and how many wet diapers. The NHS lists fewer wet diapers among the signs of dehydration.",
          ],
          ["Symptoms and notes", "Cough, rash, vomiting, a hard night, being more alert after a nap."],
        ]}
      />

      <GuideH2>Using the chart</GuideH2>
      <GuideP>
        {`Write the date and time at the top of a column, mark the reading with a dot, and join the dots. Note medicines in the strip at the bottom. Over a day or two, you'll see whether the temperature is going up, down or back and forth.`}
      </GuideP>
      <GuideP>
        {`The chart has no "fever line" on purpose. What counts as a fever depends on your child's age and how you took the temperature. The AAP explains it in `}
        <GuideA href={AAP_FEVER_AND_YOUR_BABY}>Fever and Your Baby</GuideA>.
      </GuideP>

      <GuideH2>A few practical tips</GuideH2>
      <GuideList>
        <li>
          <strong>Use the same thermometer and method across the illness</strong>{" "}
          {`when you can. Readings from different methods are harder to compare.`}
        </li>
        <li>
          <strong>Label your thermometers.</strong>{" "}
          {`The AAP suggests marking which one is oral and which is rectal, so they're never mixed up.`}
        </li>
        <li>
          <strong>{`Ear thermometers aren't reliable for babies under 6 months`}</strong>
          {`, whose ear canals are too narrow (AAP).`}
        </li>
        <li>
          <strong>Bring both pages to the appointment.</strong> {`Or take a photo of them before you leave home.`}
        </li>
      </GuideList>

      <GuideH2>When to call</GuideH2>
      <GuideP>
        {`If your baby is 3 months old or younger and has a rectal temperature of 100.4°F (38°C) or higher, the AAP says to call your pediatrician right away, even if the baby seems fine otherwise. For older children, call your pediatrician whenever you are worried. In an emergency, call 911.`}
      </GuideP>

      <GuideH2>Paper or phone?</GuideH2>
      <GuideP>
        {`MediBoo keeps this log on your phone. You add each temperature and symptom with the date and time, and the fever calendar colors each day by temperature, in °F or °C. Medicines go in the same history, and it's all ready when you see the pediatrician.`}
      </GuideP>
      <div>
        <GuideAppStoreButton guideId={GUIDE_ID} campaign="web-guide-fever-log" />
      </div>

      <GuideH2>Questions</GuideH2>
      <GuideFaq
        items={[
          {
            question: "Is this a chart of normal temperatures by age?",
            answer:
              "No. It's a blank tracking chart for your child's own readings. For what counts as a fever at each age, see the AAP link above or ask your pediatrician.",
          },
          {
            question: "Does it work in Celsius?",
            answer: "This version is in °F. A °C version is planned.",
          },
          {
            question: "Can I fill it in on my phone?",
            answer: "Yes. That's what the MediBoo app does, with the same fields.",
          },
        ]}
      />

      <GuideFooter
        meta={meta}
        safetyNote={`This log and chart are record-keeping tools. They don't diagnose anything or give medical advice, and they don't replace your pediatrician. If you are worried about your child, call your pediatrician. In an emergency, call 911.`}
        sources={
          <>
            American Academy of Pediatrics (HealthyChildren.org):{" "}
            <GuideA href={AAP_FEVER_AND_YOUR_BABY}>Fever and Your Baby</GuideA>;{" "}
            <GuideA href="https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/How-to-Take-a-Childs-Temperature.aspx">
              {`How to Take a Child's Temperature`}
            </GuideA>
            ; NHS, <GuideA href="https://www.nhs.uk/conditions/fever-in-children/">Fever in children</GuideA>.
          </>
        }
      />
    </GuideArticle>
  );
}
