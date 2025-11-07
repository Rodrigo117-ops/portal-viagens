"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "../styles/CardDestino.module.css";
import type { Destino } from "../data/destinos";

interface CardDestinoProps {
  destino: Destino;
}

export function CardDestino({ destino }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={destino.imagem}
          alt={destino.nome}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3>{destino.nome}</h3>
        <p>{destino.resumo}</p>
      </div>
    </Link>
  );
}
