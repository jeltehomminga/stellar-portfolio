import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

const title = "Anti-A11y: bad apps, fixed"
const description =
  "A free mobile game by Jelte Homminga. Play broken app screens on purpose, feel the frustration, then play them fixed and learn the accessibility rule behind each one."
const image = {
  url: "/anti-a11y/og.jpg",
  width: 1024,
  height: 500,
  alt: "The worst apps ever. Beat them. A phone with a broken screen next to the same phone, fixed.",
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://stellar-web.dev/anti-a11y" },
  openGraph: { title, description, type: "website", url: "https://stellar-web.dev/anti-a11y", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}

const levels = [
  ["Slip subscribe", "a subscribe button that fires while you scroll.", "2.5.2, Pointer Cancellation"],
  ["Draw to accept", "a terms screen you have to draw on.", "2.5.1, Pointer Gestures"],
  ["Dodging Reject", "a Reject button that dodges your finger.", "2.5.8, Target Size (Minimum)"],
  ["Wipe the rain", "raindrops you have to drag off an ad before you can close it.", "2.5.7, Dragging Movements"],
  ["Shipped on vibes", "settings too pale to read in the sun.", "1.4.3, Contrast (Minimum)"],
  ["Password roulette", "a password field that keeps its rules secret until you break one.", "3.3.2, Labels or Instructions"],
  ["Silent Submit", "a form that shows a red border when something is wrong, and no words.", "3.3.1, Error Identification"],
  ["Form maze", "a sign-up form with a hidden timer that wipes your answers.", "2.2.1, Timing Adjustable"],
]

const AntiA11y = () => (
  <>
    <Image src="/anti-a11y/icon.png" alt="" width={72} height={72} priority className="mb-6 rounded-[16px]" />
    <h1>Anti-A11y: bad apps, fixed</h1>
    <p>
      Ever fought a cookie banner whose Reject button runs away? Squinted at pale grey text in the sun? Anti-A11y is a
      free mobile game that turns the worst app habits into a game.
    </p>
    <p>
      Get Anti-A11y for free:{" "}
      <a className="link" href="https://apps.apple.com/app/id6848443396">on the App Store for iPhone and iPad</a>, or{" "}
      <a className="link" href="https://play.google.com/store/apps/details?id=dev.stellarweb.antia11y">on Google Play for Android phones and tablets</a>.
    </p>

    <h2>How it works</h2>
    <p>
      Each level is a screen from MegaApp, a made-up super app run by Chuck Bottomline, a CEO who thinks accessibility
      costs too much. First you play the screen the MegaApp way: broken on purpose. Beat the clock before your rage
      meter fills up. Then you play the same screen fixed, and see how easy it could have been.
    </p>
    <p>
      After each level, a lesson card explains which accessibility rule (WCAG) the screen broke, who gets locked out by
      it in real life, and how to fix it.
    </p>

    <h2>The levels</h2>
    <ol>
      {levels.map(([name, what, rule]) => (
        <li key={name}>
          <strong className="font-medium">{name}:</strong> {what} WCAG {rule}.
        </li>
      ))}
    </ol>

    <h2>Made to be played by everyone</h2>
    <p>
      The game itself aims for WCAG 2.2 AA. Text grows with your system text size, the app follows dark mode and Reduce
      Motion, and outside the broken screens every action has a tap alternative. Every broken round has a “Skip to the
      fix” button, and skipping still earns a star. Read the{" "}
      <Link className="link" href="/anti-a11y/accessibility">Anti-A11y accessibility statement</Link>.
    </p>
    <p>
      The frustrating screens are deliberate. They are parodies of real accessibility mistakes, made to show why they
      hurt people. MegaApp and Chuck are fictional.
    </p>

    <h2>Who made it</h2>
    <p>
      I’m Jelte Homminga, an accessibility developer. I design and build websites and apps that work for everyone, and
      this game is how I explain why that matters. I built it with React Native. See <Link className="link" href="/#work">my other work</Link>, read{" "}
      <Link className="link" href="/blog">what I write</Link>, or{" "}
      <a className="link" href="mailto:stellarweb.bali@gmail.com">email me at stellarweb.bali@gmail.com</a>.
    </p>

    <h2>Help and privacy</h2>
    <p>
      Stuck, or found a bug? <a className="link" href="mailto:stellarweb.bali@gmail.com?subject=Anti-A11y">Email me</a> with the level,
      your device and what happened. The game has no account, no ads and no tracking. Read the{" "}
      <Link className="link" href="/anti-a11y/privacy">Anti-A11y privacy policy</Link>.
    </p>
  </>
)

export default AntiA11y
