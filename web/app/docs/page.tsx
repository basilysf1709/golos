import type { Metadata } from "next";
import { CopyBlock } from "../copy-block";

export const metadata: Metadata = {
  title: "Mac Dictation Shortcuts, Troubleshooting & CLI Docs",
  description:
    "Set up Golos push-to-talk on macOS, choose a dictation hotkey, debug recording and paste failures, and configure dictionary replacements.",
  alternates: {
    canonical: "https://www.golos.sh/docs",
  },
  openGraph: {
    title: "Mac Dictation Shortcuts, Troubleshooting & CLI Docs | Golos",
    description:
      "Set up Golos push-to-talk on macOS, choose a dictation hotkey, debug recording and paste failures, and configure dictionary replacements.",
    url: "https://www.golos.sh/docs",
  },
};

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-neutral-800 px-1.5 py-0.5 text-sm text-neutral-200">
      {children}
    </code>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function CommandRow({
  command,
  description,
}: {
  command: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-2 border-b border-neutral-800 py-3 sm:flex-row sm:gap-4">
      <code className="break-words text-sm text-neutral-200 sm:shrink-0">{command}</code>
      <span className="text-sm text-neutral-500 sm:text-right">{description}</span>
    </div>
  );
}

export default function Docs() {
  return (
    <div className="space-y-16">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mac dictation shortcuts and Golos CLI docs</h1>
        <p className="mt-2 text-neutral-400">
          Hold Right Option to record with Golos; release it to finish transcription
          and paste. This is a macOS CLI using Deepgram, not Apple&apos;s built-in
          Dictation. Start here to configure a hotkey and isolate recording,
          transcription, or paste failures.
        </p>
        <p className="mt-3 text-xs text-neutral-500">
          Updated December 4, 2026. Commands and behavior checked against source;
          macOS hardware, permissions, and live transcription were not tested in
          the Linux documentation environment.
        </p>
      </div>

      {/* TOC */}
      <nav className="flex flex-wrap gap-3 text-sm">
        {[
          ["#getting-started", "Getting Started"],
          ["#commands", "Commands"],
          ["#flags", "Flags"],
          ["#dictionary", "Dictionary"],
          ["#config", "Configuration"],
          ["#hotkeys", "Hotkeys"],
          ["#mac-dictation-shortcut", "Mac Dictation vs Golos"],
          ["#troubleshooting", "Troubleshooting"],
          ["#env", "Environment Variables"],
          ["#faq", "FAQ"],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border border-neutral-800 px-3 py-1 text-neutral-400 hover:border-neutral-600 hover:text-neutral-100 transition-colors"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Getting Started */}
      <Section id="getting-started" title="Getting Started">
        <p className="text-sm text-neutral-400">
          Install Golos with a single command:
        </p>
        <CopyBlock text="curl -fsSL https://raw.githubusercontent.com/basilysf1709/golos/main/install.sh | bash" />
        <p className="text-sm text-neutral-400">
          Then configure your Deepgram API key:
        </p>
        <CopyBlock text="golos setup" />
        <p className="text-sm text-neutral-400">
          Grant Accessibility permission to your terminal in{" "}
          <strong className="text-neutral-200">
            System Settings &rarr; Privacy &amp; Security &rarr; Accessibility
          </strong>
          , then start Golos:
        </p>
        <CopyBlock text="golos" />
        <p className="text-sm text-neutral-400">
          Hold <strong className="text-neutral-200">Right Option</strong> to
          record. Release to transcribe and paste.
        </p>
        <p className="text-sm text-neutral-400">
          The software is open source; transcription requires a Deepgram API key
          and network access. Audio is sent to Deepgram, so this is not offline
          dictation. Check{" "}
          <a className="underline" href="https://deepgram.com/pricing">Deepgram&apos;s current pricing</a>{" "}
          rather than assuming free software means unlimited free API usage.
        </p>
      </Section>

      {/* Commands */}
      <Section id="commands" title="Commands">
        <div className="rounded-lg border border-neutral-800 px-4">
          <CommandRow command="golos" description="Run in foreground" />
          <CommandRow command="golos -d" description="Run in background (detached)" />
          <CommandRow command="golos stop" description="Stop the background process" />
          <CommandRow command="golos setup" description="Configure your Deepgram API key" />
          <CommandRow command="golos version" description="Print version, commit, and build date" />
          <CommandRow command='golos add "phrase" "replacement"' description="Add a dictionary replacement" />
          <CommandRow command='golos delete "phrase"' description="Remove a dictionary entry" />
          <CommandRow command="golos list" description="List all dictionary entries" />
          <CommandRow
            command="golos import file.toml"
            description="Import dictionary entries from a TOML file"
          />
        </div>
      </Section>

      {/* Flags */}
      <Section id="flags" title="Flags">
        <p className="text-sm text-neutral-400">
          Flags are passed when running Golos (not with subcommands like{" "}
          <Code>add</Code> or <Code>stop</Code>).
        </p>
        <div className="rounded-lg border border-neutral-800 px-4">
          <CommandRow
            command="--output <mode>"
            description='Output mode: "clipboard" (default) or "stdout"'
          />
          <CommandRow
            command="--hotkey <key>"
            description='Push-to-talk key (default: "right_option")'
          />
          <CommandRow
            command="-d, --detach"
            description="Run as a background daemon"
          />
        </div>

        <h3 className="pt-2 text-sm font-medium text-neutral-300">Examples</h3>
        <CopyBlock text="golos --output stdout" />
        <p className="text-sm text-neutral-500">
          Print transcription to the terminal instead of pasting to clipboard.
        </p>
        <CopyBlock text="golos --hotkey right_command" />
        <p className="text-sm text-neutral-500">
          Use Right Command as the push-to-talk key.
        </p>
        <CopyBlock text="golos -d --output stdout" />
        <p className="text-sm text-neutral-500">
          Run in background with stdout output written to
          ~/.config/golos/golos.log, not to the launching shell&apos;s pipe.
        </p>
        <p className="text-sm text-neutral-400">
          Foreground stdout also contains startup messages, interim transcripts,
          and terminal control sequences. It is not a clean transcript-only API.
          For diagnosis, use <Code>golos --output stdout</Code> interactively;
          do not pipe unreviewed speech into a shell or treat every output line
          as a final transcription.
        </p>
      </Section>

      {/* Dictionary */}
      <Section id="dictionary" title="Dictionary">
        <p className="text-sm text-neutral-400">
          The dictionary replaces spoken words with custom text. Say
          &ldquo;period&rdquo; and get <Code>.</Code> in your output. The
          dictionary file lives at{" "}
          <Code>~/.config/golos/dictionary.toml</Code>.
        </p>

        <h3 className="pt-2 text-sm font-medium text-neutral-300">
          Add entries
        </h3>
        <CopyBlock text='golos add "period" "."' />
        <CopyBlock text={"golos add \"new line\" $'\\n'"} />
        <p className="text-sm text-neutral-400">
          The newline example uses Bash/zsh ANSI-C quoting to pass an actual
          newline. Ordinary double quotes around backslash-n pass literal
          characters; the CLI does not decode them. In the TOML example below,
          a basic string does decode <Code>\n</Code>.
        </p>
        <p className="text-sm text-neutral-400">
          Replacements run on the final transcript, not on the recognizer&apos;s
          vocabulary. For example, <Code>golos add &quot;project zephyr&quot; &quot;ProjectZephyr&quot;</Code>{" "}
          maps the illustrative input <Code>Project Zephyr is ready.</Code> to{" "}
          <Code>ProjectZephyr is ready</Code>. Matching is case-insensitive and
          substring-based, without word boundaries. Avoid short keys that can
          occur inside other words.
        </p>
        <p className="text-sm text-neutral-400">
          When the dictionary is nonempty, replacement first strips trailing
          periods, exclamation points, and question marks. Overlapping entries
          can be order-dependent because entries are held in a Go map; do not
          rely on cascading rules. Restart the running Golos process after
          editing entries: it loads the dictionary when the processor is created.
        </p>

        <h3 className="pt-2 text-sm font-medium text-neutral-300">
          Remove an entry
        </h3>
        <CopyBlock text='golos delete "period"' />

        <h3 className="pt-2 text-sm font-medium text-neutral-300">
          List all entries
        </h3>
        <CopyBlock text="golos list" />

        <h3 className="pt-2 text-sm font-medium text-neutral-300">
          Import from a file
        </h3>
        <CopyBlock text="golos import dictionary.example.toml" />
        <p className="text-sm text-neutral-400">
          The TOML file should have a <Code>[words]</Code> table:
        </p>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm">
          <code>{`[words]
"period" = "."
"comma" = ","
"question mark" = "?"
"new line" = "\\n"
"new paragraph" = "\\n\\n"
"open paren" = "("
"close paren" = ")"
"arrow" = "->"
"fat arrow" = "=>"`}</code>
        </pre>
      </Section>

      {/* Config */}
      <Section id="config" title="Configuration">
        <p className="text-sm text-neutral-400">
          Config lives at <Code>~/.config/golos/config.toml</Code>. Run{" "}
          <Code>golos setup</Code> to create it, or edit directly:
        </p>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm">
          <code>{`deepgram_api_key = "your-key"
hotkey = "right_option"
output_mode = "clipboard"
sample_rate = 16000
language = "en-US"
overlay = true`}</code>
        </pre>

        <div className="rounded-lg border border-neutral-800 px-4">
          <CommandRow command="deepgram_api_key" description="Your Deepgram API key (required)" />
          <CommandRow command="hotkey" description='Push-to-talk key (default: "right_option")' />
          <CommandRow command="output_mode" description='"clipboard" or "stdout" (default: "clipboard")' />
          <CommandRow command="sample_rate" description="Audio sample rate in Hz (default: 16000)" />
          <CommandRow command="language" description='Deepgram language code (default: "en-US")' />
          <CommandRow command="overlay" description="Show visual overlay while recording (default: true)" />
        </div>

        <h3 className="pt-2 text-sm font-medium text-neutral-300">
          Resolution order
        </h3>
        <p className="text-sm text-neutral-400">
          Settings are resolved in this order. Later sources override earlier
          ones. The current directory&apos;s .env file supplies environment
          variables only when they are not already set in the process:
        </p>
        <ol className="list-inside list-decimal space-y-1 text-sm text-neutral-400">
          <li>Built-in defaults</li>
          <li>
            <Code>~/.config/golos/config.toml</Code>
          </li>
          <li>Environment variables (including values loaded from .env)</li>
          <li>CLI flags (<Code>--output</Code>, <Code>--hotkey</Code>)</li>
        </ol>
      </Section>

      {/* Hotkeys */}
      <Section id="hotkeys" title="Hotkeys">
        <p className="text-sm text-neutral-400">
          Valid values for the <Code>hotkey</Code> config or{" "}
          <Code>--hotkey</Code> flag:
        </p>
        <div className="rounded-lg border border-neutral-800 px-4">
          <div className="flex items-center justify-between border-b border-neutral-800 py-3">
            <code className="text-sm text-neutral-200">right_option</code>
            <span className="text-sm text-neutral-500">
              Right Option / Alt key <span className="text-neutral-600">(alias: right_alt)</span>
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-neutral-800 py-3">
            <code className="text-sm text-neutral-200">right_command</code>
            <span className="text-sm text-neutral-500">
              Right Command key <span className="text-neutral-600">(alias: right_cmd)</span>
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-neutral-800 py-3">
            <code className="text-sm text-neutral-200">fn</code>
            <span className="text-sm text-neutral-500">Fn key</span>
          </div>
          <div className="flex items-center justify-between border-b border-neutral-800 py-3">
            <code className="text-sm text-neutral-200">f18</code>
            <span className="text-sm text-neutral-500">F18 key</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <code className="text-sm text-neutral-200">f19</code>
            <span className="text-sm text-neutral-500">F19 key</span>
          </div>
        </div>
        <CopyBlock text="golos --hotkey fn" />
        <p className="text-sm text-neutral-400">
          These are individual keys, not arbitrary key combinations. Use the
          exact names above: <Code>cmd</Code> and <Code>left_option</Code> are
          not supported by the current resolver. Check for conflicts with
          system shortcuts before choosing Fn or a modifier used by another app.
        </p>
      </Section>

      <Section id="mac-dictation-shortcut" title="Which Mac dictation shortcut are you changing?">
        <p className="text-sm text-neutral-400">
          For Apple&apos;s built-in Dictation, open System Settings → Keyboard →
          Dictation and choose its Shortcut setting. Apple also documents
          Edit → Start Dictation in supported text-entry contexts. That setting
          does not change Golos: Golos reads its own configuration and installs
          a macOS event tap for its push-to-talk key.
        </p>
        <p className="text-sm text-neutral-400">
          Apple&apos;s workflow starts or stops Dictation; Golos starts capture
          on key-down and finishes on key-up. If both respond to Fn, choose a
          different Golos key for a controlled test. If Voice Control is enabled,
          Apple says standard Dictation is unavailable; troubleshoot that in
          Apple&apos;s settings rather than changing a Deepgram key.
        </p>
        <p className="text-sm text-neutral-400">
          See{" "}
          <a className="underline" href="https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac">
            Apple&apos;s Dictation and shortcut instructions
          </a>{" "}
          for your macOS version. Apple&apos;s microphone-source setting applies
          to its Dictation feature; it is not a Golos input-device selector.
          Golos currently opens the default audio input through PortAudio.
        </p>
        <h3 className="text-base font-medium">A controlled push-to-talk test</h3>
        <p className="text-sm text-neutral-400">
          Finish any active recording first. If Golos is already running, stop
          it before starting a foreground test; only one instance should run.
          The next commands change the active process, not your saved hotkey:
        </p>
        <CopyBlock text={"golos stop\ngolos --hotkey right_command --output stdout"} />
        <p className="text-sm text-neutral-400">
          If no instance is running, skip <Code>golos stop</Code>. The foreground
          startup banner should show <Code>Hotkey: right_command</Code> and{" "}
          <Code>Output: stdout</Code>. Those are source-derived expectations,
          not a captured session. Hold Right Command, say a short nonsensitive
          phrase, then release. This requests cloud transcription and may incur
          API usage; it is a test for you to run on your Mac, not a simulated
          benchmark. Exit with Ctrl+C when finished.
        </p>
      </Section>

      <Section id="troubleshooting" title="Mac dictation not working: isolate the failing stage">
        <p className="text-sm text-neutral-400">
          First distinguish Apple Dictation from Golos. For Golos, follow the
          path in order: startup → hotkey event → microphone capture → Deepgram
          result → dictionary replacement → output. Changing every setting at
          once makes it harder to identify which stage failed.
        </p>
        <h3 className="text-base font-medium">1. Startup exits before the ready message</h3>
        <p className="text-sm text-neutral-400">
          Read the first error. A missing-key error points to <Code>golos setup</Code>;
          a TOML parsing error points to config syntax. An unknown hotkey or
          output mode points to the accepted values above. Configuration is
          loaded before flag overrides, so a valid hotkey flag cannot repair
          malformed TOML or supply a missing API key. Do not publish config files
          or environment dumps when asking for help.
        </p>
        <h3 className="text-base font-medium">2. Ready appears, but holding the key does nothing</h3>
        <p className="text-sm text-neutral-400">
          Confirm the startup banner matches the intended key, and press the
          correct side of the keyboard. Grant the terminal Accessibility
          permission in System Settings → Privacy &amp; Security → Accessibility.
          Clipboard mode explicitly checks this permission; stdout mode still
          uses the event tap and is not a permissions bypass. The error{" "}
          <Code>failed to create event tap</Code> directs you back to Accessibility.
        </p>
        <h3 className="text-base font-medium">3. Recording starts, but no final text arrives</h3>
        <p className="text-sm text-neutral-400">
          Check the terminal for capture or connection errors. Check macOS
          microphone permission and the default input device if capture fails.
          A moving VU meter is evidence of incoming audio, not proof of successful
          transcription. Deepgram authentication and network access are separate
          from hotkey permission; an offline connection cannot produce a new
          cloud transcript. The <Code>(no speech detected)</Code> message means
          no final text was delivered, not a definitive diagnosis of your microphone.
        </p>
        <h3 className="text-base font-medium">4. Text appears, but it is not pasted</h3>
        <p className="text-sm text-neutral-400">
          Stdout deliberately does not paste. After exiting the diagnostic
          session, run <Code>golos --output clipboard --hotkey right_command</Code>{" "}
          and focus a scratch text document before recording. Clipboard mode
          replaces the clipboard contents, then synthesizes Cmd+V. It does not
          restore the previous clipboard or guarantee every application accepts
          the paste. Never test in a password field, production console, or
          command prompt where accidental input would be dangerous.
        </p>
        <p className="text-sm text-neutral-400">
          Detached mode sends both stdout and stderr to{" "}
          <Code>~/.config/golos/golos.log</Code> and truncates that file on each
          detached launch. Foreground mode makes errors easier to see without
          restarting repeatedly. Transcripts can appear in diagnostics and logs;
          inspect and redact them locally before sharing an error report.
        </p>
      </Section>

      {/* Env vars */}
      <Section id="env" title="Environment Variables">
        <p className="text-sm text-neutral-400">
          These override the matching config.toml values:
        </p>
        <div className="rounded-lg border border-neutral-800 px-4">
          <CommandRow command="DEEPGRAM_API_KEY" description="Overrides deepgram_api_key" />
          <CommandRow command="GOLOS_OUTPUT" description="Overrides output_mode" />
          <CommandRow command="GOLOS_HOTKEY" description="Overrides hotkey" />
        </div>
        <CopyBlock text='DEEPGRAM_API_KEY="your-key" golos' />
        <p className="text-sm text-neutral-500">
          You can also put variables in a <Code>.env</Code> file in your
          working directory.
        </p>
      </Section>
      <Section id="faq" title="Frequently asked questions">
        <h3 className="text-base font-medium">Can I change the hotkey without editing config?</h3>
        <p className="text-sm text-neutral-400">
          Yes. Start a new session with <Code>golos --hotkey right_command</Code>.
          CLI flags override environment and config for that process. They do not
          update an already-running instance or persist into the next launch.
        </p>
        <h3 className="text-base font-medium">Does a custom dictionary train speech recognition?</h3>
        <p className="text-sm text-neutral-400">
          No. It replaces text after transcription. Choose distinctive phrases,
          inspect the actual recognizer output, and avoid overlapping replacement
          keys. It cannot recover words absent from the final transcript.
        </p>
        <h3 className="text-base font-medium">Where should I go next?</h3>
        <p className="text-sm text-neutral-400">
          Read the <a className="underline" href="/">Golos overview</a>, compare{" "}
          <a className="underline" href="/vs/wisprflow">Golos and Wispr Flow</a>,
          or browse <a className="underline" href="/blog">guides and comparisons</a>.
          For implementation details, inspect the{" "}
          <a className="underline" href="https://github.com/basilysf1709/golos/blob/main/internal/config.go">config loader</a>,{" "}
          <a className="underline" href="https://github.com/basilysf1709/golos/blob/main/internal/hotkey_darwin.go">hotkey resolver</a>,{" "}
          <a className="underline" href="https://github.com/basilysf1709/golos/blob/main/internal/dictionary.go">dictionary</a>, and{" "}
          <a className="underline" href="https://github.com/basilysf1709/golos/blob/main/cli/cli.go">CLI lifecycle</a>.
        </p>
      </Section>
    </div>
  );
}
