import type JSZip from "jszip";

/** Taille des morceaux regroupés en Blob pendant l'écriture du ZIP. */
const TAILLE_PART = 32 * 1024 * 1024;

/**
 * Remplace `zip.generateAsync({ type: "blob" })` pour les gros dossiers.
 * JSZip concatène tout le ZIP dans un seul Uint8Array avant de construire le
 * Blob : au-delà de quelques Go (≈ 2 500 PDF) l'allocation échoue
 * (« Bug : can't construct the Blob. »). Ici le ZIP est écrit en flux et
 * regroupé en Blobs de 32 Mo, que le navigateur peut déporter sur disque.
 */
export function zipEnBlob(zip: JSZip, onPourcent?: (pourcent: number) => void): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const parts: Blob[] = [];
    let tampon: Uint8Array[] = [];
    let taille = 0;
    const vider = () => {
      if (!tampon.length) return;
      // JSZip fournit des Uint8Array sur des ArrayBuffer ordinaires ; l'annotation
      // générique de TypeScript élargit sinon leur tampon à SharedArrayBuffer.
      parts.push(new Blob(tampon as Uint8Array<ArrayBuffer>[]));
      tampon = [];
      taille = 0;
    };
    zip
      .generateInternalStream({ type: "uint8array", streamFiles: true, compression: "STORE" })
      .on("data", (morceau: Uint8Array, meta) => {
        tampon.push(morceau);
        taille += morceau.length;
        if (taille >= TAILLE_PART) vider();
        onPourcent?.(meta.percent);
      })
      .on("error", reject)
      .on("end", () => {
        vider();
        resolve(new Blob(parts, { type: "application/zip" }));
      })
      .resume();
  });
}
