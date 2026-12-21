import type { Metadata } from "next"
import Link from "next/link"

const title = "Anti-A11y accessibility statement"
const description =
  "How accessible the game Anti-A11y is, how it is tested, what is broken on purpose, and the problems I know about."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://stellar-web.dev/anti-a11y/accessibility" },
  openGraph: { title, description, type: "website", url: "https://stellar-web.dev/anti-a11y/accessibility" },
}

const Accessibility = () => (
  <>
    <h1>Anti-A11y accessibility statement</h1>
    <p className="text-small text-ink-faint">Last reviewed: 21 December 2026</p>
    <p>
      <Link className="link" href="/anti-a11y">Anti-A11y</Link> is a game about accessibility, so the game itself should meet the bar it
      teaches: WCAG 2.2 at level AA, and EN 301 549, the European standard for apps.
    </p>

    <h2>The broken screens are broken on purpose</h2>
    <p>
      On the App Store, my accessibility labels leave the broken screens out. What each one locks out: Draw to accept and
      Wipe the rain can’t be played with VoiceOver. Shipped on vibes is too pale to read. Silent Submit marks mistakes by
      colour only. In Dodging Reject, one button stays tiny at large text. All broken screens stay light in dark mode.
      The game is not tested with Voice Control yet.
    </p>
    <p>
      Each level starts with a screen that breaks one WCAG rule on purpose, as teaching material. These screens are not
      meant to conform. Every one has a “Skip to the fix” button at the top. Screen reader users hear that the level is
      broken on purpose and land on that button. Skipping still earns a star.
    </p>
    <p>
      Everything else in the app aims to meet WCAG 2.2 AA: the menu, the level intros, the timer and rage meter, the
      fixed version of every screen, and the lesson cards.
    </p>
    <p>The timer is a score, not a limit. Outside the broken screens nothing runs out.</p>

    <h2>How I test it</h2>
    <ul>
      <li>
        Automated tests on every change, including contrast checks of every colour pair in light and dark mode.
      </li>
      <li>My own accessibility checker, run on the iOS Simulator, on every screen.</li>
      <li>
        The fixed screen of every level played on iOS and Android at the largest text sizes, in dark mode, with Reduce
        Motion, and with an external keyboard on Android.
      </li>
      <li>
        December 2026: the menu, How to play, sharing and every fixed screen and lesson played with VoiceOver on iPhone
        and iPad simulators, and with TalkBack on an Android emulator. On a real iPhone: levels 1 and 3 so far.
      </li>
    </ul>

    <h2>What is built in</h2>
    <ul>
      <li>The Atkinson Hyperlegible Next typeface, designed for low vision.</li>
      <li>
        Text follows your system text size. Most text grows to the largest accessibility sizes; headings and the timer
        stop at 200%.
      </li>
      <li>
        The app follows your settings for dark mode, Reduce Motion and bold text. The broken screens stay light.
      </li>
      <li>Portrait and landscape both work.</li>
      <li>
        Every action has a tap alternative. Nothing needs dragging, drawing or a gesture, except on the broken screens.
      </li>
      <li>Clear focus rings for keyboard and switch users.</li>
      <li>One switch turns off all sound and vibration.</li>
      <li>No account, no ads and no tracking.</li>
    </ul>

    <h2>Known problems</h2>
    <ul>
      <li>
        In Form maze on Android, with a hardware keyboard, the focus jumps back up after the last field: to “Skip to the
        fix” on the broken screen, and to the timer on the fixed one. The Tab key brings you back to the form.
      </li>
      <li>
        The password field on the fixed Password roulette screen is not set up for password managers, because their
        suggestions would break the level’s joke rules.
      </li>
      <li>
        On Android, TalkBack says the state of the “Sound and vibration” switch twice: “checked, on”.
      </li>
    </ul>
    <p>If you find another one, I want to hear about it.</p>

    <h2>Tell me if something doesn’t work</h2>
    <p>
      If anything in the app gets in your way, email{" "}
      <a className="link" href="mailto:stellarweb.bali@gmail.com?subject=Anti-A11y">stellarweb.bali@gmail.com</a>. Tell me the level, your
      device and what happened. I’ll reply within two working days.
    </p>
  </>
)

export default Accessibility
