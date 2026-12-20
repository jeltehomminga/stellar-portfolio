import type { Metadata } from "next"
import Link from "next/link"

const title = "Anti-A11y privacy policy"
const description = "Anti-A11y collects no data. What stays on your device, and the one file the app downloads."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://stellar-web.dev/anti-a11y/privacy" },
  openGraph: { title, description, type: "website", url: "https://stellar-web.dev/anti-a11y/privacy" },
}

const Privacy = () => (
  <>
    <h1>Anti-A11y privacy policy</h1>
    <p className="text-small text-ink-faint">Last updated: 20 December 2026</p>
    <p>
      <Link className="link" href="/anti-a11y">Anti-A11y</Link> is a game made by Jelte Homminga and published in the app stores by PT
      Stellar Web Development. It shows, on purpose, what bad accessibility feels like, and then how the same screen
      works when it is fixed.
    </p>

    <h2>What the app collects</h2>
    <p>
      Nothing. The app has no accounts, no ads, no analytics and no crash reporting. It does not send any data about you
      to me or to anyone else.
    </p>

    <h2>What stays on your device</h2>
    <ul>
      <li>
        Your results per level (stars, best times and your last round) and your Sound setting. They are saved in the
        app’s own storage and are deleted when you delete the app.
      </li>
      <li>
        Anything you type in the game’s forms, for example a made-up password or date of birth. It stays in the game’s
        memory while you play and is never saved or sent anywhere. Please don’t type real personal details: the forms
        are part of the game.
      </li>
    </ul>

    <h2>Settings file</h2>
    <p>
      At most once a day, the app downloads a small settings file from stellar-web.dev, for example to switch levels on
      or off. Like any web request, this shows your IP address to my host, Vercel. The request carries no other data
      about you, and I don’t store it or link it to you. If the download fails, the app keeps the settings it last
      downloaded, or uses its built-in settings if it has none.
    </p>

    <h2>Sharing and links</h2>
    <p>
      “Share result” opens your phone’s own share sheet with a picture of your result. Nothing is shared until you pick
      an app and send it. The links in the app open this website in your browser. This website counts visits with Vercel
      Analytics, which uses no cookies.
    </p>

    <h2>Children</h2>
    <p>The app is not made for children and does not knowingly collect data from anyone.</p>

    <h2>Changes</h2>
    <p>If this policy changes, I update this page and the date above.</p>

    <h2>Contact</h2>
    <p>
      Jelte Homminga, PT Stellar Web Development:{" "}
      <a className="link" href="mailto:stellarweb.bali@gmail.com">stellarweb.bali@gmail.com</a>
    </p>
  </>
)

export default Privacy
