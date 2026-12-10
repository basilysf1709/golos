import type { Metadata } from "next";
import Link from "next/link";
import { CopyBlock } from "../../copy-block";

const title = "Dragon dictation on Mac: when Golos is an alternative";
const description =
  "Compare Dragon and Golos for Mac dictation. Audit vocabulary and voice macros, migrate text replacements with TOML, and understand cloud costs and output limits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.golos.sh/vs/dragon" },
  openGraph: { title, description, url: "https://www.golos.sh/vs/dragon" },
  twitter: { title, description },
};

const faqs = [
  {
    question: "Does Dragon Professional support macOS?",
    answer: "Nuance discontinued Dragon Professional Individual for Mac on October 22, 2018. Its current Dragon Professional v16 page describes a Windows product. Existing Mac perpetual licenses are not the same as current macOS compatibility or ongoing updates.",
  },
  {
    question: "Is Golos a free Dragon alternative?",
    answer: "Golos is MIT-licensed software with no software purchase required. Recognition uses your own Deepgram account and API key; service usage can incur charges. It is not unlimited free transcription or an offline recognizer.",
  },
  {
    question: "Can I import my Dragon profile or voice macros?",
    answer: "Golos has no Dragon profile or macro importer. Its import command accepts a TOML words table and merges phrase-to-text replacements. These replacements do not execute commands, train the recognizer, or transfer a Dragon speech profile.",
  },
  {
    question: "Is Golos suitable for medical dictation?",
    answer: "This comparison establishes no medical accuracy, compliance certification, or suitability for protected data. A replacement dictionary is not a validated medical vocabulary model. Evaluate your organization's requirements and the complete audio, logging, clipboard, and service data path separately.",
  },
];

export default function VsDragon() {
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
          Comparison · Published February 26, 2026 · Updated December 10, 2026
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Dragon dictation on Mac: when Golos is an alternative
        </h1>
        <p className="text-neutral-400">
          Golos can replace a narrow workflow: hold a hotkey, dictate text, and
          paste the result into a Mac application. It cannot replace a Dragon
          speech profile, voice-command system, or specialized documentation
          deployment. Start by separating the text you need from the actions
          your existing setup performs. That inventory matters more than a
          generic feature checklist or an untested accuracy claim.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Which Dragon product are you replacing?</h2>
        <p className="text-neutral-400">
          Nuance&apos;s <a className="underline" href="https://nuance.custhelp.com/app/answers/detail/a_id/27843/">Mac end-of-life notice</a> says
          Dragon Professional Individual for Mac was discontinued effective
          October 22, 2018, with no further updates. It also says existing version
          6 customers retain their perpetual licenses. That does not establish
          compatibility with a current macOS release; do not interpret
          &ldquo;discontinued&rdquo; as remotely disabling every existing installation.
        </p>
        <p className="text-neutral-400">
          The current <a className="underline" href="https://www.nuance.com/dragon/business-solutions/dragon-professional.html">Dragon Professional v16 product page</a> describes
          Windows, custom voice commands, boilerplate insertion, macros, and
          transcription from existing audio files. Those are vendor-documented
          capabilities, not features we tested. This page compares that workflow
          with Golos, not every product carrying the Dragon name. Check the
          specific edition and current vendor quote rather than relying on an
          old universal price.
        </p>
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Workflow boundaries for Golos and Dragon Professional</caption>
            <thead className="bg-neutral-900 text-neutral-300">
              <tr>{["Need", "Golos", "Dragon Professional v16"].map((label) => <th key={label} scope="col" className="px-4 py-3">{label}</th>)}</tr>
            </thead>
            <tbody className="text-neutral-400">
              {[
                ["Platform", "macOS CLI", "Windows product"],
                ["Recognition", "Deepgram Nova-3 cloud streaming", "Vendor speech recognition product"],
                ["Reusable text", "Local phrase-to-text replacements", "Custom words and auto-texts"],
                ["Computer actions", "No voice-command or macro engine", "Custom commands and workflow macros"],
                ["Existing audio files", "No file-transcription CLI command", "Vendor documents file transcription"],
                ["Cost boundary", "MIT software; separate API usage", "Check edition and current vendor quote"],
              ].map(([need, golos, dragon]) => (
                <tr key={need} className="border-t border-neutral-800">
                  <th scope="row" className="px-4 py-3 font-medium text-neutral-300">{need}</th>
                  <td className="px-4 py-3">{golos}</td>
                  <td className="px-4 py-3">{dragon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Audit a migration before importing anything</h2>
        <p className="text-neutral-400">
          Divide your existing customizations into three groups. Plain text
          expansions, such as a project name or email sign-off, are candidates
          for manual conversion. Recognition vocabulary and acoustic profiles
          are not transferable: Golos applies replacements after Deepgram
          returns text. Commands that switch windows, navigate fields, format
          documents, or run scripts have no equivalent in the replacement map.
          Keep those dependencies visible instead of silently dropping them.
        </p>
        <p className="text-neutral-400">
          For example, &ldquo;release signature&rdquo; can become two lines of
          literal text. &ldquo;Send this email&rdquo; must not be treated as an
          executable action. A replacement containing a shell command remains
          text, but pasting it into a terminal can still be dangerous. Test in a
          disposable text document, not a shell prompt, production console, or
          message composer that might submit on Enter.
        </p>
        <p className="text-neutral-400">
          This is a manual migration, not a Dragon export converter. First record
          the intended spoken phrase, its expected transcription, and the exact
          replacement. If the recognizer emits different words, changing the
          replacement value will not fix the trigger. Use synthetic, non-sensitive
          examples while checking each stage.
        </p>
      </section>

      <section className="scroll-mt-24 space-y-4" id="migration-example">
        <h2 className="text-xl font-semibold">Worked example: migrate a text expansion safely</h2>
        <p className="text-neutral-400">
          Create a new file named <code>dragon-text-migration.toml</code> with this
          content. The quoted key contains spaces; the basic string&apos;s
          <code> \n </code> escape represents an actual newline after TOML decoding.
          Do not paste a Dragon profile into this file.
        </p>
        <CopyBlock text={'[words]\n"release signature" = "Regards,\\nRelease Engineering"'} />
        <p className="text-neutral-400">
          Before changing an existing dictionary, make a separate backup. These
          shell commands create a unique temporary directory and copy the file
          if it exists. Keep the printed location until you finish validation;
          a temporary directory is not a durable backup strategy.
        </p>
        <CopyBlock text={'backup_dir="$(mktemp -d)" && {\n  if [ -f "$HOME/.config/golos/dictionary.toml" ]; then\n    cp "$HOME/.config/golos/dictionary.toml" "$backup_dir/dictionary.toml"\n  fi\n  printf \'Backup directory: %s\\n\' "$backup_dir"\n}'} />
        <p className="text-neutral-400">
          On a Mac with Golos installed, stop a running instance before changing
          its dictionary, import the file, and inspect the stored entries:
        </p>
        <CopyBlock text={"golos stop\ngolos import ./dragon-text-migration.toml\ngolos list"} />
        <p className="text-neutral-400">
          For this one-entry file, the source-derived import message is
          <code> imported 1 entries</code>. That count means entries read, not
          necessarily new entries added. Import merges into the existing map;
          the same case-insensitive phrase overwrites its previous value.
          Other entries remain. Inspect the list before restarting Golos so the
          recording process loads the updated dictionary.
        </p>
        <p className="text-neutral-400">
          With an isolated dictionary containing only this entry, a transcript of
          <code> RELEASE SIGNATURE.</code> becomes exactly:
        </p>
        <CopyBlock text={"Regards,\nRelease Engineering"} />
        <p className="text-neutral-400">
          We verified TOML import, overwrite count, and this replacement using
          Golos&apos;s unmodified dictionary implementation in a Linux test harness.
          The input was synthetic text, not recognized audio. macOS recording,
          hotkeys, clipboard insertion, and Dragon software were not exercised
          by that test.
        </p>
        <p className="text-neutral-400">
          Two edge cases matter. Matching is case-insensitive substring matching,
          not a whole-word vocabulary engine. Avoid short triggers that could
          occur inside unrelated words. Also, when the dictionary is nonempty,
          trailing periods, exclamation marks, and question marks are removed
          before replacement—even if no phrase matches. Overlapping rules have
          no guaranteed order because entries are iterated from a Go map.
          Use distinct triggers and verify punctuation explicitly.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Debug recognition separately from delivery</h2>
        <p className="text-neutral-400">
          Golos loads configuration, captures microphone audio while the hotkey
          is held, streams to Deepgram Nova-3, applies the local dictionary to
          final text, then delivers it. The default output writes the clipboard
          and simulates Command-V; this is not a guarantee that every application
          or focused control accepts pasted text. Check permissions and focus
          before diagnosing a recognition problem.
        </p>
        <p className="text-neutral-400">
          If the wrong phrase appears before replacement, investigate microphone,
          language, network, and recognition output. If the phrase is correct but
          expansion fails, inspect the TOML file and restart after editing.
          A malformed dictionary can load as empty, so keep a known-good backup.
          If final text is correct but nothing appears in the document, test
          delivery in a simple text editor and follow the
          {" "}<Link className="underline" href="/docs#mac-dictation-shortcut">hotkey and output diagnostic guide</Link>.
        </p>
        <p className="text-neutral-400">
          <code>GOLOS_OUTPUT=stdout golos</code> selects terminal output, but
          startup and debug messages also use standard output. Do not pipe the
          stream directly into an executor or assume it contains only final
          transcript lines. Debug output can include dictated text; treat logs
          as potentially sensitive. No speech-recognition accuracy, latency,
          or setup-time benchmark is established by this comparison.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Choose by workflow, not a blanket winner</h2>
        <p className="text-neutral-400">
          Choose Golos when inspectable source, a Mac terminal workflow, and
          simple push-to-talk text entry fit the task. Free software does not
          make recognition free: you need a Deepgram account, an API key, network
          access, and an acceptable service budget. Check
          {" "}<a className="underline" href="https://deepgram.com/pricing">current Deepgram pricing</a> rather
          than assuming promotional credits last indefinitely. Open source also
          does not mean offline; audio leaves the machine for recognition.
        </p>
        <p className="text-neutral-400">
          Keep evaluating Dragon or another suitable system when your workflow
          depends on voice macros, file transcription, centrally managed
          customizations, or specialized organizational requirements. For
          local-versus-cloud Mac options, read the
          {" "}<Link className="underline" href="/vs/superwhisper">Superwhisper comparison</Link>;
          for a packaged dictation workflow, see
          {" "}<Link className="underline" href="/vs/wisprflow">Golos versus Wispr Flow</Link>.
          Neither comparison substitutes for testing your own required tasks.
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

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Sources and next steps</h2>
        <p className="break-words text-sm text-neutral-400">
          Vendor documentation checked December 10, 2026. Golos behavior was
          checked against its
          {" "}<a className="underline" href="https://github.com/basilysf1709/golos/tree/31b4f7b65ca5dccd8b311327db3d37ba095b8066">implementation</a>,
          particularly <code>main.go</code>, <code>internal/dictionary.go</code>,
          {" "}<code>processor/processor.go</code>, and
          <code> internal/clipboard_darwin.go</code>. Start with the
          {" "}<Link className="underline" href="/docs">installation and configuration docs</Link>,
          or inspect the
          {" "}<a className="underline" href="https://github.com/basilysf1709/golos/releases">release downloads</a>.
          There is no claim here that a software license, dictionary, or
          cloud-provider integration establishes regulatory compliance.
        </p>
      </section>
    </>
  );
}
