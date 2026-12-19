import type { Metadata } from "next";
import Link from "next/link";
import { CopyBlock } from "../../copy-block";

const title = "Golos vs Wispr Flow: Mac alternatives for dictation";
const description =
  "Compare Golos vs Wispr Flow, check whether Apple Dictation runs on your Mac offline, and try one editing task before switching to a CLI or local app.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.golos.sh/vs/wisprflow" },
  openGraph: { title, description, url: "https://www.golos.sh/vs/wisprflow" },
  twitter: { title, description },
};

const faqs = [
  {
    question: "Is Golos a free Wispr Flow alternative?",
    answer: "Golos is free, MIT-licensed software, but transcription requires your own Deepgram API key. Deepgram usage is billed separately after any applicable credits. Wispr Flow also offers a free plan, with weekly usage limits, alongside paid plans.",
  },
  {
    question: "Does Golos work offline?",
    answer: "No. Golos streams microphone audio to Deepgram Nova-3 for transcription. Open-source code does not mean local speech recognition; you need a network connection and a valid Deepgram API key.",
  },
  {
    question: "Can I use Golos on Windows or Linux?",
    answer: "No. Golos currently targets macOS. Its installer rejects other operating systems, and its hotkey and clipboard integration use macOS APIs. Wispr Flow lists Mac, Windows, iPhone, and Android for dictation.",
  },
  {
    question: "Does Golos rewrite my dictation with an AI editor?",
    answer: "The current Golos transcription path uses Deepgram punctuation and smart formatting, then applies local dictionary replacements. It does not include a separate general-purpose AI rewriting or voice-command editing step.",
  },
];

export default function VsWisprFlow() {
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
        <p className="text-sm font-medium text-green-400">Comparison · Updated December 19, 2026</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Wispr Flow alternatives for Mac: Golos, Apple Dictation or Handy?</h1>
        <p className="text-neutral-400">
          For occasional notes, try Apple Dictation first. For offline speech
          recognition, consider Handy. Choose Golos for a Mac terminal workflow
          with cloud transcription. Keep Wispr Flow if its editing saves you
          more work than switching would.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">What do you want to change?</h2>
        <dl className="space-y-4 text-sm text-neutral-400">
          <div>
            <dt className="font-medium text-neutral-100">Stop paying for short notes</dt>
            <dd>
              Try dictating into Notes with <a className="underline" href="https://support.apple.com/en-gb/guide/mac-help/mh40584/mac">Apple Dictation</a>.
              If you prefer Flow&apos;s cleanup, check whether its free weekly
              allowance covers your normal week before replacing it.
            </dd>
          </div>
          <div>
            <dt className="font-medium text-neutral-100">Keep speech recognition on the Mac</dt>
            <dd>
              Open System Settings → Keyboard → Dictation. Check whether your Mac
              says it processes general dictation on-device or needs internet.
              That notice doesn&apos;t cover search boxes. If you need a separate
              offline app, <a className="underline" href="https://github.com/cjpais/handy">Handy</a> runs
              recognition locally. Golos sends audio to Deepgram even in stdout mode.
            </dd>
          </div>
          <div>
            <dt className="font-medium text-neutral-100">Control output from a terminal</dt>
            <dd>
              With <Link className="underline" href="/docs#getting-started">Golos set up</Link>,
              run <code>golos --output stdout</code> instead of pasting into the
              focused app. Expect status messages alongside text. The CLI is
              MIT-licensed, but Deepgram usage may cost money.
            </dd>
          </div>
        </dl>
        <div className="space-y-2 rounded-lg border border-neutral-800 p-4 text-sm text-neutral-400">
          <h3 className="font-medium text-neutral-100">Try the same correction before switching</h3>
          <p>Say “Move the demo to Tuesday, sorry, Thursday at noon.”</p>
          <p>
            Target: “Move the demo to Thursday at noon.” This is the intended
            note, not a measured transcript. Count the edits to remove the old
            day and preserve the time. Compare Flow with your candidate in the
            same editor, one app at a time. For Golos, use clipboard mode first,
            then repeat in stdout mode to check where the text goes.
          </p>
          <p>
            If Tuesday survives, don&apos;t add a global Tuesday-to-Thursday
            replacement: it would also change correct dates. Keep Flow if it
            handles your corrections reliably and the alternative needs manual edits.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Golos vs Wispr Flow</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Golos and Wispr Flow dictation comparison</caption>
            <thead className="bg-neutral-900 text-neutral-300">
              <tr>{["Decision", "Golos", "Wispr Flow"].map((label) => <th key={label} scope="col" className="px-4 py-3">{label}</th>)}</tr>
            </thead>
            <tbody className="text-neutral-400">
              {[
                ["Cost model", "Free software; separate Deepgram usage", "Free plan with limits; paid plans available"],
                ["Dictation platforms", "macOS", "Mac, Windows, iPhone, Android"],
                ["Interface", "Terminal commands and TOML configuration", "Packaged dictation app"],
                ["Text processing", "Deepgram transcription and local replacements", "Polished-text dictation"],
                ["Custom vocabulary", "Local phrase-to-text dictionary", "Personal dictionary and snippets"],
                ["Terminal output", "Explicit stdout output mode", "Evaluate the app workflow you need"],
                ["Source access", "MIT-licensed repository", "Vendor-managed product"],
              ].map(([label, golos, flow]) => (
                <tr key={label} className="border-t border-neutral-800">
                  <th scope="row" className="px-4 py-3 font-medium text-neutral-300">{label}</th>
                  <td className="px-4 py-3">{golos}</td><td className="px-4 py-3">{flow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-400">
          This is a workflow comparison, not an accuracy or latency benchmark.
          We have not measured the products against the same recordings. Microphone
          quality, accent, background noise, vocabulary, and network conditions can
          change the result, so use your own representative text before switching.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Compare total cost, not just the download price</h2>
        <p>
          Golos is MIT-licensed software that you can download and inspect without
          buying a Golos subscription. Its speech recognition is a separate service:
          you supply a Deepgram API key, and audio is sent to Deepgram Nova-3. Any
          trial or account credits belong to that provider, not to an unlimited
          transcription allowance bundled with Golos. Check your account&apos;s terms
          and usage rather than assuming that an open-source download makes speech
          processing permanently free.
        </p>
        <p>
          <a className="underline" href="https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included">Wispr Flow&apos;s US plans</a> include
          a free plan with weekly limits and Pro at $15 per person per month, or
          $12 per person per month billed annually. Those are different billing
          commitments. Its free plan may be enough for occasional dictation; a
          paid plan may fit someone who wants the app and its included features
          without managing a separate speech API account.
        </p>
        <p>
          For Golos, consult <a className="underline" href="https://deepgram.com/pricing">Deepgram&apos;s current pricing</a> for
          the streaming model, language, and account plan you use. Compare your
          actual audio usage with the subscription option rather than estimating
          from typing time. This page does not promise savings, a particular free
          allowance, or a cost per month: those depend on usage and provider terms.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Where Golos fits a developer&apos;s Mac workflow</h2>
        <p>
          The default interaction is push-to-talk: hold Right Option, speak, and
          release. Golos streams audio for transcription and delivers the final
          text through its selected output mode. In clipboard mode it writes the
          result to the system clipboard and simulates Command-V. Put the cursor
          in the intended text field before speaking, and review the pasted text
          before submitting a message or executing a terminal command.
        </p>
        <p>
          That makes Golos useful when the terminal is already part of your day.
          You can start it in the foreground, configure it through a TOML file,
          and change the hotkey without adopting a separate settings-heavy app.
          It is not a guarantee that every application will accept simulated
          paste. Focus, macOS permissions, and the target application still matter.
          Test a harmless sentence in a plain text editor first.
        </p>
        <CopyBlock text="golos --hotkey right_command" />
        <p>
          The CLI also offers a stdout mode instead of clipboard delivery. Be
          careful when integrating it with scripts: the current foreground process
          prints startup messages, live feedback, and terminal control sequences
          as well as the transcript. Treat it as terminal output to inspect, not
          a guaranteed transcript-only machine interface. Never pipe unreviewed
          speech directly into a shell that executes it.
        </p>
        <CopyBlock text="golos --output stdout" />
        <p>
          See the <Link className="underline" href="/docs#flags">flag reference</Link> and
          <Link className="underline" href="/docs#config"> configuration guide</Link> for
          the current options. Golos also supports detached operation with
          <code> golos -d</code> and stopping that process with <code>golos stop</code>.
          Start in the foreground while checking your setup so errors are easier to see.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Dictionary replacements are not an AI editor</h2>
        <p>
          Golos applies a local dictionary after it receives the transcript. A
          spoken phrase can become a product name, punctuation mark, or other
          text you repeatedly need. For example, you can map a distinctive phrase
          to a project identifier, then list your saved entries to check the result.
          This is a deterministic replacement step, not model training or a prompt
          that teaches Deepgram a new vocabulary.
        </p>
        <CopyBlock text={'golos add "project codename" "ProjectAtlas"'} />
        <CopyBlock text="golos list" />
        <p>
          The current implementation matches phrases case-insensitively and can
          replace substrings within larger words. Prefer distinctive phrases over
          short fragments, and avoid overlapping entries whose replacement order
          could matter. Changes are loaded when the processor starts, so restart
          your running Golos session after editing the dictionary. The
          <Link className="underline" href="/docs#dictionary"> dictionary documentation</Link> explains
          adding, deleting, and importing entries.
        </p>
        <p>
          Wispr Flow presents its dictation as polished writing and lists personal
          dictionary and snippet features. If your goal is automatic cleanup rather
          than literal phrase replacement, evaluate that app behavior directly.
          Golos&apos;s current path uses Deepgram punctuation and smart formatting,
          followed by replacements; it does not provide a separate general-purpose
          rewriting assistant. Neither approach removes the need to review important text.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Open source does not mean offline dictation</h2>
        <p>
          You can audit Golos&apos;s code, but the current transcription provider is
          cloud-based Deepgram. A working network connection and valid API key are
          required. Do not select Golos for an offline-only or device-only audio
          requirement. Review the speech provider&apos;s data handling terms and your
          organization&apos;s policy before dictating confidential material.
        </p>
        <p>
          Consider local output too. Clipboard mode replaces the clipboard contents,
          and the current implementation prints transcript-related debug output.
          Detached operation writes process output to a log. Treat terminal history,
          log access, and clipboard managers as part of your privacy evaluation,
          rather than assuming that cloud transport is the only place text can appear.
          These are implementation observations, not a compliance certification.
        </p>
      </section>

      <section className="space-y-4 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Try a small migration before replacing your workflow</h2>
        <p>
          Golos currently supports macOS, and its installer requires Homebrew and
          installs PortAudio when needed. Read the installer before running it if
          you want to inspect what it changes. It installs a binary under
          <code> /usr/local/bin</code>; depending on directory permissions, that
          can require administrator authorization. Your Deepgram account is a
          separate prerequisite, not something the software license supplies.
        </p>
        <CopyBlock text="curl -fsSL https://raw.githubusercontent.com/basilysf1709/golos/main/install.sh | bash" />
        <CopyBlock text="golos setup" />
        <p>
          Grant the terminal the required macOS permissions, including Accessibility
          for the hotkey and simulated paste, then start <code>golos</code>.
          Use a plain text editor to test a short sentence, a project name, and
          punctuation. Check the destination, dictionary behavior, and provider
          usage before extending the trial to your everyday tools. These commands
          are documented from source; this comparison is not a macOS runtime test.
        </p>
        <p>
          Stay with a packaged app if managing credentials and terminal processes
          adds more work than it removes. Choose Golos when source access and
          explicit configuration are useful to you. For setup details, continue to
          <Link className="underline" href="/docs#getting-started"> getting started</Link>,
          or return to the <Link className="underline" href="/">Golos product page</Link>.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Frequently asked questions</h2>
        {faqs.map(({ question, answer }) => (
          <div key={question} className="space-y-2">
            <h3 className="font-medium text-neutral-200">{question}</h3>
            <p className="text-sm text-neutral-400">{answer}</p>
          </div>
        ))}
      </section>
      <section className="space-y-3 text-sm text-neutral-400">
        <h2 className="text-xl font-semibold text-neutral-100">Sources and review scope</h2>
        <p>
          Shortlist checked December 19, 2026 against the Apple and Handy guides
          linked above and <a className="underline" href="https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included">Wispr Flow&apos;s US plan details</a>.
          Original comparison reviewed December 1, 2026 against the
          <a className="underline" href="https://github.com/basilysf1709/golos/tree/757ab83"> Golos source</a>,
          <a className="underline" href="https://wisprflow.ai/"> Wispr Flow product page</a>,
          <a className="underline" href="https://wisprflow.ai/pricing"> Wispr Flow pricing</a>, and
          <a className="underline" href="https://deepgram.com/pricing"> Deepgram pricing</a>.
          Vendor plans and supported platforms can change. No comparative speed,
          recognition accuracy, or resource-use measurements are claimed here.
        </p>
      </section>
    </>
  );
}
