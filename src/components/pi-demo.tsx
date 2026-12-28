"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "@/app/page.module.css";

const ITERATIONS = 100_000;
const ERROR_MESSAGE = "No se pudo completar el cálculo. Inténtalo de nuevo.";

type CalculationState =
  | { status: "idle" }
  | { status: "calculating" }
  | { status: "success"; value: number }
  | { status: "error"; message: string };

export function PiDemo() {
  const workerRef = useRef<Worker | null>(null);
  const [calculation, setCalculation] = useState<CalculationState>({ status: "idle" });

  const getWorker = useCallback(() => {
    if (workerRef.current) {
      return workerRef.current;
    }

    const worker = new Worker(new URL("../workers/pi.worker.ts", import.meta.url), {
      type: "module",
    });

    worker.onmessage = (event: MessageEvent<number>) => {
      setCalculation({ status: "success", value: event.data });
    };

    worker.onerror = () => {
      worker.terminate();
      workerRef.current = null;
      setCalculation({ status: "error", message: ERROR_MESSAGE });
    };

    workerRef.current = worker;
    return worker;
  }, []);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const handleCalculate = useCallback(() => {
    setCalculation({ status: "calculating" });

    try {
      getWorker().postMessage(ITERATIONS);
    } catch {
      workerRef.current?.terminate();
      workerRef.current = null;
      setCalculation({ status: "error", message: ERROR_MESSAGE });
    }
  }, [getWorker]);

  const isCalculating = calculation.status === "calculating";

  return (
    <main className={styles.layout}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Next.js + Web Worker</p>
        <h1>Do work in a WebWorker!</h1>
        <p className={styles.description}>
          El cálculo de PI se ejecuta en un worker nativo para mantener el hilo principal libre.
        </p>
      </header>

      <section className={styles.card} aria-labelledby="calculator-title">
        <h2 id="calculator-title">Calculate PI</h2>
        <button
          type="button"
          className={styles.button}
          onClick={handleCalculate}
          disabled={isCalculating}
          aria-describedby="pi-result"
        >
          Calculate PI
        </button>

        <div id="pi-result" className={styles.result} aria-live="polite" aria-atomic="true">
          {calculation.status === "idle" && <p>Pulsa el botón para comenzar.</p>}
          {calculation.status === "calculating" && <p>Calculando…</p>}
          {calculation.status === "success" && (
            <p>
              Resultado: <output>{calculation.value}</output>
            </p>
          )}
          {calculation.status === "error" && <p role="alert">{calculation.message}</p>}
        </div>
      </section>
    </main>
  );
}
