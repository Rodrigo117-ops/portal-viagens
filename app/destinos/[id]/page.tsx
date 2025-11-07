import { destinos } from "../../../data/destinos";
import styles from "../../../styles/DestinoDetalhe.module.css";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface DestinoPageProps {
  params: {
    id: string;
  };
}

export default function DestinoDetalhePage({ params }: DestinoPageProps) {
  const destino = destinos.find((d) => d.id === params.id);

  if (!destino) {
    return notFound();
  }

  return (
    <main className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image
          src={destino.imagem}
          alt={destino.nome}
          fill
          priority
          className={styles.image}
        />
      </div>

      <section className={styles.content}>
        <h1>{destino.nome}</h1>
        <p className={styles.localizacao}>{destino.localizacao}</p>
        <p className={styles.descricao}>{destino.descricao}</p>
        {destino.destaque && (
          <p className={styles.destaque}>
            ✦ Destaque: {destino.destaque}
          </p>
        )}
        {destino.precoMedio && (
          <p className={styles.preco}>Preço médio estimado: {destino.precoMedio}</p>
        )}
        <Link href="/destinos" className={styles.backLink}>
          ← Voltar para a listagem
        </Link>
      </section>
    </main>
  );
}
