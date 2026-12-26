
"use client";

import { useState } from "react";

type Card = {
  name: string;
  number: string;
  meaning: string;
};

const tarot: Card[] = [
  { number: "0", name: "El Loco", meaning: "Un camino nuevo se abre. Es momento de animarte a lo desconocido." },
  { number: "I", name: "El Mago", meaning: "Tenés herramientas y capacidad para transformar tus ideas en realidad." },
  { number: "II", name: "La Sacerdotisa", meaning: "Escuchá tu intuición. Hay respuestas que todavía no se muestran." },
  { number: "III", name: "La Emperatriz", meaning: "Tiempo de creación, abundancia y crecimiento." },
  { number: "IV", name: "El Emperador", meaning: "Es momento de ordenar tus asuntos y tomar las riendas." },
  { number: "V", name: "El Papa", meaning: "La experiencia y los consejos pueden iluminar tu camino." },
  { number: "VI", name: "Los Enamorados", meaning: "Una elección importante involucra tus sentimientos y deseos." },
  { number: "VII", name: "El Carro", meaning: "Avanzá con decisión. El movimiento puede abrir nuevas puertas." },
  { number: "VIII", name: "La Fuerza", meaning: "Tu mayor poder está en la paciencia y el dominio de tus impulsos." },
  { number: "IX", name: "El Ermitaño", meaning: "Necesitás un momento de reflexión para encontrar tu propia respuesta." },
  { number: "X", name: "La Rueda de la Fortuna", meaning: "Los ciclos cambian. Una nueva etapa puede estar comenzando." },
  { number: "XI", name: "La Justicia", meaning: "Es tiempo de mirar los hechos con claridad y actuar con equilibrio." },
  { number: "XII", name: "El Colgado", meaning: "Quizás debas mirar la situación desde otra perspectiva." },
  { number: "XIII", name: "La Muerte", meaning: "Algo necesita terminar para que otra cosa pueda comenzar." },
  { number: "XIV", name: "La Templanza", meaning: "La paciencia y el equilibrio serán tus mejores aliados." },
  { number: "XV", name: "El Diablo", meaning: "Reconocé aquello que te ata y recuperá tu libertad." },
  { number: "XVI", name: "La Torre", meaning: "Una estructura puede cambiar. No todo lo que cae es una pérdida." },
  { number: "XVII", name: "La Estrella", meaning: "La esperanza vuelve a iluminar un camino que parecía oscuro." },
  { number: "XVIII", name: "La Luna", meaning: "Hay dudas y emociones que necesitan tiempo para aclararse." },
  { number: "XIX", name: "El Sol", meaning: "¡La pelota entró! Llegan claridad, alegría y ganas de salir a jugar." },
  { number: "XX", name: "El Juicio", meaning: "Una revelación puede ayudarte a comprender tu historia." },
  { number: "XXI", name: "El Mundo", meaning: "Una etapa encuentra su cierre y abre la puerta a nuevos horizontes." },
];

const positions = ["PASADO", "PRESENTE", "FUTURO"];

function shuffle(cards: Card[]) {
  const result = [...cards];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export default function Home() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState("home");
  const [drawn, setDrawn] = useState<Card[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [interpretation, setInterpretation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function startReading() {
    if (!question.trim()) return;

    setDrawn(shuffle(tarot).slice(0, 9));
    setSelected([]);
    setInterpretation("");
    setError("");
    setPhase("select");
  }

  function selectCard(index: number) {
    if (selected.includes(index) || selected.length >= 3) return;
    setSelected([...selected, index]);
  }

  async function askPayador() {
    if (selected.length !== 3 || loading) return;

    setPhase("reading");
    setLoading(true);
    setError("");
    setInterpretation("");

    const cartas = selected.map((index, i) => ({
      nombre: drawn[index].name,
      posicion: positions[i],
      significado: drawn[index].meaning,
    }));

    try {
      const response = await fetch("/api/interpretar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pregunta: question,
          cartas,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo obtener la interpretación.");
      }

      if (!data.interpretacion) {
        throw new Error("El Payador no devolvió una interpretación.");
      }

      setInterpretation(data.interpretacion);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "El Payador tuvo un inconveniente. Probá nuevamente."
      );
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setQuestion("");
    setDrawn([]);
    setSelected([]);
    setInterpretation("");
    setError("");
    setLoading(false);
    setPhase("home");
  }

  return (
    <main className="min-h-screen bg-[#171b15] px-5 py-8 text-[#f1dfb7] md:px-12">
      <div className="mx-auto max-w-5xl border border-[#a9824c]/60 p-3 md:p-5">
        <div className="border border-[#a9824c]/40 px-5 py-12 text-center md:py-16">

          <p className="mb-7 text-xs tracking-[0.5em] text-[#c49a60]">
            UN ORÁCULO DE ESTA TIERRA
          </p>

          <div className="mb-6 text-5xl">☀️</div>

          <h1 className="font-serif text-4xl font-bold tracking-widest text-[#e6c58e] md:text-7xl">
            TAROT
          </h1>

          <h2 className="mt-2 font-serif text-3xl tracking-[0.2em] text-[#e6c58e] md:text-5xl">
            TRUCO CRIOLLO
          </h2>

          <div className="mx-auto my-8 h-px max-w-xs bg-[#a9824c]" />

          <p className="mx-auto max-w-xl font-serif text-lg italic leading-8 text-[#d6c29e]">
            La suerte está echada, pero el destino siempre
            tiene una carta escondida.
          </p>

          {phase === "home" && (
            <div className="mx-auto mt-12 max-w-xl">
              <div className="mb-6 text-5xl">🃏</div>

              <h3 className="mb-4 font-serif text-2xl text-[#e6c58e]">
                ¿Qué pregunta te trae por estos pagos?
              </h3>

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Escribí aquello que querés consultar..."
                className="min-h-32 w-full border border-[#a9824c] bg-[#22271e] p-4 text-[#f1dfb7] outline-none placeholder:text-[#89795e]"
              />

              <button
                onClick={startReading}
                disabled={!question.trim()}
                className="mt-7 border border-[#d0a66a] bg-[#8b382b] px-10 py-4 text-sm tracking-widest text-white transition hover:bg-[#a64b38] disabled:opacity-40"
              >
                CONSULTAR AL DESTINO
              </button>
            </div>
          )}

          {phase === "select" && (
            <div className="mt-12">
              <h3 className="font-serif text-2xl text-[#e6c58e]">
                Elegí tus tres cartas
              </h3>

              <p className="mt-3 text-sm text-[#c4ad88]">
                Concentrate en tu pregunta y elegí tres cartas boca abajo.
              </p>

              <p className="mt-5 text-sm text-[#d0a66a]">
                Cartas elegidas: {selected.length} de 3
              </p>

              <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-3 md:grid-cols-5">
                {drawn.map((card, index) => (
                  <button
                    key={index}
                    onClick={() => selectCard(index)}
                    disabled={selected.includes(index) || selected.length >= 3}
                    className={`flex aspect-[2/3] flex-col items-center justify-center border-2 border-[#c49a60] bg-[#78382c] p-2 text-4xl transition hover:-translate-y-2 hover:bg-[#994b38] ${
                      selected.includes(index) ? "opacity-40" : ""
                    }`}
                  >
                    <span>✦</span>
                    <span className="mt-3 text-2xl">🃏</span>
                    <span className="mt-3 text-sm">✦</span>
                  </button>
                ))}
              </div>

              {selected.length === 3 && (
                <button
                  onClick={askPayador}
                  className="mt-9 border border-[#d0a66a] bg-[#8b382b] px-10 py-4 text-sm tracking-widest text-white hover:bg-[#a64b38]"
                >
                  REVELAR MIS CARTAS
                </button>
              )}
            </div>
          )}

          {phase === "reading" && (
            <div className="mt-12">
              <h3 className="font-serif text-2xl text-[#e6c58e]">
                Tu destino entre tres cartas
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm italic text-[#c4ad88]">
                Tu pregunta: {question}
              </p>

              <div className="mt-10 grid gap-7 md:grid-cols-3">
                {selected.map((index, i) => {
                  const card = drawn[index];

                  return (
                    <div
                      key={index}
                      className="border border-[#a9824c] bg-[#22271e] p-5"
                    >
                      <p className="mb-5 text-xs tracking-[0.3em] text-[#c49a60]">
                        {positions[i]}
                      </p>

                      <div className="mx-auto flex aspect-[2/3] max-w-40 flex-col items-center justify-center border-2 border-[#c49a60] bg-[#78382c] p-3">
                        <span className="text-3xl">☀</span>
                        <span className="my-5 font-serif text-4xl">
                          {card.number}
                        </span>
                        <span className="text-3xl">✦</span>
                      </div>

                      <h4 className="mt-5 font-serif text-xl text-[#e6c58e]">
                        {card.name}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-[#d6c29e]">
                        {card.meaning}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mx-auto mt-12 max-w-3xl border border-[#a9824c] bg-[#22271e] p-6 text-left md:p-10">
                <p className="mb-3 text-center text-xs tracking-[0.4em] text-[#c49a60]">
                  UNA PALABRA DEL PAYADOR
                </p>

                <h3 className="mb-7 text-center font-serif text-3xl text-[#e6c58e]">
                  El rincón de la pulpería
                </h3>

                {loading && (
                  <div className="py-8 text-center">
                    <p className="font-serif text-xl italic text-[#d6c29e]">
                      El Payador está templando la guitarra...
                    </p>
                    <p className="mt-3 text-sm text-[#a9824c]">
                      Dejemos que las cartas encuentren su copla.
                    </p>
                    <div className="mt-6 animate-pulse text-4xl">✦ ☀ ✦</div>
                  </div>
                )}

                {error && (
                  <div className="py-5 text-center">
                    <p className="text-[#e6a18c]">{error}</p>
                    <button
                      onClick={askPayador}
                      className="mt-6 border border-[#d0a66a] bg-[#8b382b] px-8 py-3 text-sm tracking-widest text-white hover:bg-[#a64b38]"
                    >
                      VOLVER A CONSULTAR
                    </button>
                  </div>
                )}

                {interpretation && (
                  <div className="whitespace-pre-wrap font-serif text-lg leading-9 text-[#e5d2ad]">
                    {interpretation}
                  </div>
                )}
              </div>

              <p className="mx-auto mt-9 max-w-xl font-serif italic text-[#c49a60]">
                Las cartas muestran símbolos y posibilidades.
                El camino, como siempre, lo hacés vos.
              </p>

              <button
                onClick={reset}
                className="mt-8 border border-[#d0a66a] bg-[#8b382b] px-10 py-4 text-sm tracking-widest text-white hover:bg-[#a64b38]"
              >
                NUEVA CONSULTA
              </button>
            </div>
          )}

          <div className="mt-16 text-2xl tracking-[0.5em] text-[#a9824c]">
            ✦ ❖ ✦
          </div>

          <p className="mt-5 text-xs tracking-[0.3em] text-[#a98d66]">
            ENTRE EL AZAR Y EL DESTINO
          </p>
        </div>
      </div>

      <footer className="mt-8 text-center text-xs tracking-widest text-[#8c795c]">
        TAROT TRUCO CRIOLLO · UNA TRADICIÓN IMAGINARIA
      </footer>
    </main>
  );
}
