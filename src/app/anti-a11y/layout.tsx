import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"

// Plain text pages for the game: the home of the app's store, share and settings links.
const AntiA11yLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <SiteHeader />
    <main
      id="main"
      className="mx-auto max-w-[42rem] px-6 pt-12 sm:px-8 sm:pt-20 [&_h1]:text-title [&_h1]:font-semibold [&_h1]:text-accent [&_h2]:mt-12 [&_h2]:text-h2 [&_h2]:font-semibold [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_p]:max-w-[62ch] [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
    >
      {children}
    </main>
    <Footer />
  </>
)

export default AntiA11yLayout
