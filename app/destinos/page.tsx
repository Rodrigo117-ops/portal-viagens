import { destinos } from "../../data/destinos";
import { CardDestino } from "../../components/CardDestino";
import styles from "../../styles/Destinos.module.css";

export default function DestinosPage() {
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>Destinos disponíveis</h1>
        <p>
          Explore nossa seleção de destinos turísticos e veja detalhes de cada um clicando no cartão.
        </p>
      </header>

      <section className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </section>
    </main>
  );
}
