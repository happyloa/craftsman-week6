import type { Metadata } from "next";
import styles from "./reference.module.css";

export const metadata: Metadata = { title: "Reference" };

export default function ReferencePage() {
  return (
    <main className={styles.board}>
      <h1 className="sr-only">Reference</h1>
      <section className={styles.icons}>
        <h2>Icon</h2>
        <div className={styles.entries}>
          <h3>Material Design Icons</h3>
          <a href="https://fonts.google.com/icons">
            https://material.io/tools/icons/?style=baseline
          </a>
        </div>
      </section>
      <section className={styles.fonts}>
        <h2>Font</h2>
        <div className={styles.entries}>
          <div>
            <p>Logo</p>
            <h3>Raleway</h3>
            <a href="https://fonts.google.com/specimen/Raleway">
              https://fonts.google.com/specimen/Raleway
            </a>
          </div>
          <div>
            <p>Text</p>
            <h3>Roboto</h3>
            <a href="https://fonts.google.com/specimen/Roboto">
              https://fonts.google.com/specimen/Roboto
            </a>
          </div>
        </div>
      </section>
      <section className={styles.images}>
        <h2>Image</h2>
        <div className={styles.entries}>
          <h3>Unsplash</h3>
          <a href="https://unsplash.com/collections/9973363/craftsman">
            https://unsplash.com/collections/9973363/craftsman
          </a>
        </div>
      </section>
    </main>
  );
}
