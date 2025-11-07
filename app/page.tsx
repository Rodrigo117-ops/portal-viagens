import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1>Bem-vindo ao Portal de Viagens</h1>
        <p>
          Descubra destinos incríveis, explore novas culturas e planeje sua próxima
          aventura em poucos cliques.
        </p>
        <Link href="/destinos" className={styles.ctaButton}>
          Ver destinos
        </Link>
      </section>
      <section className={styles.highlight}>
        <h2>Por que viajar com a gente?</h2>
        <ul>
          <li>Destinos selecionados cuidadosamente.</li>
          <li>Informações claras e organizadas.</li>
          <li>Interface simples para estudar Next.js na prática.</li>
        </ul>
      </section>
    </main>
  );
}
