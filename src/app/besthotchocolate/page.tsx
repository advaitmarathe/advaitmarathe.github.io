import type { Metadata } from "next";
import styles from "../page.module.css";

// The site is a static export (GitHub Pages), so there are no server redirects:
// this page forwards with a meta refresh and shows a link in case that's blocked.
const URL = "https://hotchocolate.advaitmarathe.com";

export const metadata: Metadata = {
  title: "Best hot chocolate in SF",
  alternates: { canonical: URL },
};

export default function BestHotChocolate() {
  return (
    <main className={styles.main}>
      <meta httpEquiv="refresh" content={`0; url=${URL}`} />
      <p className={styles.bio}>
        Taking you to <a href={URL}>my hot chocolate list</a>…
      </p>
    </main>
  );
}
