import type { Metadata } from "next";
import Link from "next/link";
import { CopyBlock } from "../../copy-block";

const title = "Golos vs Superwhisper: cloud CLI or local dictation?";
const description =
  "Compare Golos and Superwhisper on Mac: local and cloud models, free software versus API costs, dictionary behavior, privacy boundaries, and terminal output.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.golos.sh/vs/superwhisper" },
  openGraph: { title, description, url: "https://www.golos.sh/vs/superwhisper" },
  twitter: { title, description },
};

const faqs = [
  {
    question: "Is Golos a free Superwhisper alternative?",
    answer: "Golos is free, MIT-licensed software, but requires your own Deepgram account and separately billed transcription usage after any applicable credits. Superwhisper also has a free plan with local Whisper models; Pro adds cloud models and other features.",
  },
  {
    question: "Can Golos replace Superwhisper for offline dictation?",
    answer: "No. Golos streams audio to Deepgram Nova-3. Superwhisper supports local voice models; keeping its entire processing pipeline offline also requires disabling cloud language processing or selecting a supported local language model.",
  },
  {
    question: "Does Golos train a model on my dictionary?",
    answer: "No. The current dictionary is a local phrase-to-text replacement map applied after transcription. It is not a recognition-hint list or model-training feature.",
  },
  {
    question: "Which product is faster or more accurate?",
    answer: "This comparison does not establish a winner. No matched recordings or hardware benchmark was run. Evaluate your actual microphone, language, vocabulary, model settings, and network conditions.",
  },
];

export default function VsSuperWhisper() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }) }}
      />
      <header className="space-y-4">
        <p className="text-sm font-medium text-green-400">
          Comparison · Published February 26, 2026 · Updated December 7, 2026
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Golos vs Superwhisper</h1>
        <p className="text-neutral-400">
          Choose Golos for a small, inspectable macOS dictation CLI using your own
          Deepgram account. Choose Superwhisper when you need local speech models
          or a packaged app with configurable processing modes. Golos is not an
          offline alternative, and Superwhisper is not subscription-only: its free
          plan includes local Whisper dictation. The useful comparison is where
          audio goes, what transforms the text, and how the result reaches your editor.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Compare the processing pipeline</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Golos and Superwhisper workflow differences</caption>
            <thead className="bg-neutral-900 text-neutral-300">
              <tr>{["Decision", "Golos", "Superwhisper"].map((label) => <th key={label} scope="col" className="px-4 py-3">{label}</th>)}</tr>
            </thead>
            <tbody className="text-neutral-400">
              {[
                ["Speech recognition", "Deepgram Nova-3 cloud streaming", "Local and cloud voice models"],
                ["Software and usage", "MIT software; separate Deepgram usage", "Free local Whisper plan; paid Pro options"],
                ["Text transformation", "Provider formatting, then local replacements", "Replacements and optional language-model processing"],
                ["Offline workflow", "Not supported", "Local models; check both processing stages"],
                ["Product scope", "macOS CLI", "App available beyond macOS; check platform feature support"],
                ["Configuration", "TOML, environment variables, CLI flags", "Modes, vocabulary, and app settings"],
              ].map(([label, golos, superwhisper]) => (
                <tr key={label} className="border-t border-neutral-800">
                  <th scope="row" className="px-4 py-3 font-medium text-neutral-300">{label}</th>
                  <td className="px-4 py-3">{golos}</td>
                  <td className="px-4 py-3">{superwhisper}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-400">
          Superwhisper&apos;s current documentation lists macOS, Windows, Linux,
          iOS, and Android. That is not a promise of feature parity. This guide
          concerns a Mac workflow; Golos&apos;s macOS hotkey and paste implementation
          does not become portable just because the CLI is written in Go.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Follow the audio and text separately</h2>
        <p>
          Golos captures microphone audio while the hotkey is held and streams it
          to Deepgram. Its current provider configuration selects Nova-3, enables
          punctuation and smart formatting, and requests interim results. On release,
          the processor stops capture, drains queued audio, requests finalization,
          gathers final text, and applies the local dictionary before delivery.
          Local replacements do not make the preceding speech-recognition step local.
        </p>
        <p>
          Superwhisper separates a voice model from optional language-model
          processing. Its <a className="underline" href="https://superwhisper.com/docs/models/voice">voice-model documentation</a> includes
          local Whisper models as well as cloud choices, including Deepgram Nova.
          Comparing “Whisper versus Deepgram” alone therefore misses the actual
          product decision: the selected Superwhisper mode may itself use cloud recognition.
        </p>
        <p>
          For an offline requirement, inspect both stages. A local recognizer
          followed by a cloud rewrite still sends text off-device. Superwhisper&apos;s{" "}
          <a className="underline" href="https://superwhisper.com/docs/security/sensitive-data">data-flow guide</a> describes
          local recognition with either no AI post-processing or a local language
          model. Golos has no corresponding local recognition path. Do not dictate
          confidential material into either tool until its chosen configuration
          and provider agreements satisfy your organization&apos;s requirements.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Free software is not the same as free transcription</h2>
        <p>
          Golos does not sell a software subscription. You supply a Deepgram API
          key, and usage belongs to that account. Credits, rates, and retention
          terms are provider-specific; consult <a className="underline" href="https://deepgram.com/pricing">Deepgram pricing</a> rather
          than assuming an unlimited allowance. No monthly savings estimate is
          defensible without your actual audio usage and account terms.
        </p>
        <p>
          As checked December 7, 2026, Superwhisper&apos;s{" "}
          <a className="underline" href="https://superwhisper.com/docs/billing/plans">plan documentation</a> lists
          unlimited local Whisper dictation, vocabulary, replacements, and up to
          two modes without AI processing on Free. It lists Pro at $8.49 monthly,
          $84.99 annually, or $249.99 lifetime. Store pricing can differ. Pro adds
          cloud models and other features; it is inaccurate to describe every
          Superwhisper user as paying a recurring subscription.
        </p>
        <p>
          Hardware and network constraints are separate from billing. Local
          models require a compatible device and model downloads; cloud recognition
          requires connectivity. We have not measured CPU use, battery life,
          latency, or word error rate across these products. Vendor model ratings
          are not a controlled Golos comparison, so this page makes no speed or
          accuracy superiority claim.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Worked example: migrate one replacement, not your whole workflow</h2>
        <p>
          Suppose you want the recognized phrase “release marker” to become
          “RELEASE_TAG” in a draft note. This is deliberately a distinctive ASCII
          phrase, not a short fragment that could occur inside ordinary words.
          Superwhisper distinguishes recognition vocabulary from post-transcription
          replacements in its <a className="underline" href="https://superwhisper.com/docs/get-started/interface-vocabulary">vocabulary guide</a>.
          Golos implements the second concept only: its dictionary does not send
          hints to the speech model or train it to recognize your project names.
        </p>
        <p>
          On your Mac, first install Golos from the <Link className="underline" href="/docs">setup guide</Link>,
          configure your own key with <code>golos setup</code>, and review the
          required permissions. The following commands modify your local Golos
          dictionary. Use a disposable phrase and check existing entries before
          replacing anything you already depend on.
        </p>
        <CopyBlock text={'golos list\ngolos add "release marker" "RELEASE_TAG"\ngolos list\ngolos --hotkey right_command --output clipboard'} />
        <p>
          Focus a plain-text editor, hold Right Command, speak a harmless sentence
          containing the phrase, then release. Review the result before submitting
          it anywhere. The actual speech-recognition result depends on the audio.
          The following is a deterministic replacement example, not a recording
          or an observed cloud transcript:
        </p>
        <CopyBlock text={'Dictionary: "release marker" -> "RELEASE_TAG"\nInput text:  "Ship release marker today."\nOutput text: "Ship RELEASE_TAG today"'} />
        <p>
          Why did the final period disappear? With a nonempty dictionary, the
          current implementation trims trailing periods, exclamation marks, and
          question marks before iterating over replacements—even if no phrase
          matches. Matching is case-insensitive substring matching, not whole-word
          matching. A short entry such as “tag” can also change “staging.”
          These are implementation constraints, not model mistakes.
        </p>
        <p>
          Multiple entries are stored in a Go map, whose iteration order is not
          guaranteed. Avoid overlapping phrases or replacements that introduce
          another dictionary key: chained transformations can depend on order.
          Start with one entry, inspect the result, then add independent mappings.
          Restart a running Golos session after dictionary edits so its loaded
          dictionary reflects the saved file. Remove this example afterward with{" "}
          <code>golos delete &quot;release marker&quot;</code>.
        </p>
        <p>
          The pure-Go replacement example was checked locally on Linux, without
          microphone access or an API call. The macOS hotkey, capture, and paste
          procedure is source-checked guidance, not a claim that native behavior
          or Superwhisper was tested on that machine.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Debug the boundary that actually failed</h2>
        <p>
          No reaction to the hotkey points first to the selected key and macOS
          Accessibility permission for the terminal. A recording with no useful
          transcript needs microphone/input and provider checks. A visible final
          transcript that never reaches the editor points instead to output mode,
          focus, paste permissions, or the target application. Keep those stages
          separate rather than changing the dictionary to repair an audio problem.
        </p>
        <p>
          The output choice matters for automation. Clipboard mode writes text to
          the system clipboard and simulates Command-V; it is not a structured
          editor integration. Golos also offers <code>golos --output stdout</code>,
          but the foreground process prints startup messages, feedback, and terminal
          control sequences alongside transcription. Do not treat it as a clean
          JSON or transcript-only stream, and never pipe unreviewed speech into
          a shell for execution.
        </p>
        <p>
          For a meaningful trial, use non-sensitive examples from your own work:
          an ordinary sentence, an acronym, a filename, and a phrase replacement.
          Record which model, output mode, and transformations you selected.
          Check the recognized words before evaluating replacement behavior.
          This is a suggested evaluation protocol, not a published benchmark
          or an instruction to send billable audio automatically.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Frequently asked questions</h2>
        {faqs.map(({ question, answer }) => (
          <div key={question} className="space-y-2">
            <h3 className="font-medium text-neutral-200">{question}</h3>
            <p className="text-sm text-neutral-400">{answer}</p>
          </div>
        ))}
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Sources and next steps</h2>
        <p>
          Golos behavior was checked against its{" "}
          <a className="underline" href="https://github.com/basilysf1709/golos/tree/b574c84e68c51f41f1c62bf1d3cf220985bddcab">implementation</a>,
          especially the provider, processor, dictionary, and output paths.
          Superwhisper claims above come from its linked primary documentation,
          checked December 7, 2026; they are not independent performance measurements.
        </p>
        <p>
          Start with the <Link className="underline" href="/docs">Golos installation and troubleshooting guide</Link>,
          compare the <Link className="underline" href="/vs/wisprflow">Wispr Flow workflow</Link>,
          or return to the <Link className="underline" href="/">product overview</Link>.
          Keep Superwhisper if fully local recognition is a requirement. Try Golos
          when an inspectable Mac CLI and your own cloud account are the desired trade-off.
        </p>
      </section>
    </>
  );
}
