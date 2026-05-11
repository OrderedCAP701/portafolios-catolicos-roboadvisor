import React, { useMemo, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

function calcularRecomendacion({ edad, horizonte, riesgo, objetivo, filtroCatolico }) {
  let score = 0;

  if (edad < 40) score += 2;
  else if (edad <= 55) score += 1;

  if (horizonte >= 10) score += 2;
  else if (horizonte >= 5) score += 1;

  if (riesgo === "alto") score += 2;
  else if (riesgo === "moderado") score += 1;

  if (objetivo === "crecimiento") score += 2;
  else if (objetivo === "balance") score += 1;

  let perfil = "Conservador";
  let explicacion = "El cliente prioriza estabilidad, liquidez y preservación de capital.";
  let recomendacion = [
    { name: "AVEFX - Ave Maria Bond Fund", value: 60 },
    { name: "CATH - Catholic Values ETF", value: 20 },
    { name: "IAU - Gold ETF", value: 10 },
    { name: "Money Market", value: 10 },
  ];

  if (score >= 4 && score <= 6) {
    perfil = "Moderado";
    explicacion = "El cliente combina búsqueda de crecimiento con control razonable del riesgo.";
    recomendacion = [
      { name: "AVEFX - Ave Maria Bond Fund", value: 40 },
      { name: "CATH - Catholic Values ETF", value: 45 },
      { name: "AVEWX - Ave Maria World Equity", value: 10 },
      { name: "Money Market", value: 5 },
    ];
  }

  if (score >= 7) {
    perfil = "Agresivo";
    explicacion = "El cliente tiene horizonte largo y mayor tolerancia a la volatilidad.";
    recomendacion = [
      { name: "AVEFX - Ave Maria Bond Fund", value: 15 },
      { name: "CATH - Catholic Values ETF", value: 70 },
      { name: "AVEWX - Ave Maria World Equity", value: 10 },
      { name: "IAU - Gold ETF", value: 5 },
    ];
  }

  const activosExcluidos = filtroCatolico === "si"
    ? ["Aborto", "Pornografía", "Juego", "Armas controvertidas", "Tabaco"]
    : [];

  return { score, perfil, recomendacion, activosExcluidos, explicacion };
}

function ejecutarPruebasInternas() {
  const pruebas = [
    {
      nombre: "Cliente conservador",
      entrada: { edad: 65, horizonte: 3, riesgo: "bajo", objetivo: "preservacion", filtroCatolico: "si" },
      esperado: "Conservador",
    },
    {
      nombre: "Cliente moderado",
      entrada: { edad: 50, horizonte: 7, riesgo: "moderado", objetivo: "balance", filtroCatolico: "si" },
      esperado: "Moderado",
    },
    {
      nombre: "Cliente agresivo",
      entrada: { edad: 30, horizonte: 15, riesgo: "alto", objetivo: "crecimiento", filtroCatolico: "si" },
      esperado: "Agresivo",
    },
    {
      nombre: "Filtro moral desactivado",
      entrada: { edad: 35, horizonte: 10, riesgo: "alto", objetivo: "crecimiento", filtroCatolico: "no" },
      esperado: 0,
      campo: "activosExcluidos",
    },
  ];

  return pruebas.map((prueba) => {
    const resultado = calcularRecomendacion(prueba.entrada);
    const valor = prueba.campo === "activosExcluidos" ? resultado.activosExcluidos.length : resultado.perfil;
    return {
      prueba: prueba.nombre,
      esperado: prueba.esperado,
      obtenido: valor,
      aprobado: valor === prueba.esperado,
    };
  });
}

export default function OrderedCapitalRoboAdvisor() {
  const [edad, setEdad] = useState(35);
  const [horizonte, setHorizonte] = useState(10);
  const [riesgo, setRiesgo] = useState("moderado");
  const [objetivo, setObjetivo] = useState("crecimiento");
  const [filtroCatolico, setFiltroCatolico] = useState("si");

  const resultado = useMemo(
    () => calcularRecomendacion({ edad, horizonte, riesgo, objetivo, filtroCatolico }),
    [edad, horizonte, riesgo, objetivo, filtroCatolico]
  );

  const pruebasInternas = useMemo(() => ejecutarPruebasInternas(), []);
  const todasAprobadas = pruebasInternas.every((p) => p.aprobado);

  const colors = ["#1f2937", "#6b7280", "#9ca3af", "#d1d5db"];

  return (
    <div className="min-h-screen bg-stone-50 p-6 text-stone-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="text-center space-y-3">
          <div className="text-5xl" aria-hidden="true">⚖️</div>
          <h1 className="text-3xl font-bold tracking-tight">Portafolios Católicos RoboAdvisor</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Prototipo fintech para asignación automatizada de portafolios de inversión católicos utilizando lógica algorítmica y filtros morales.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">📋</span>
              <h2 className="text-xl font-semibold">Datos del inversionista</h2>
            </div>

            <div className="space-y-2">
              <label className="font-medium" htmlFor="edad">Edad: {edad} años</label>
              <input
                id="edad"
                type="range"
                min="18"
                max="75"
                value={edad}
                onChange={(e) => setEdad(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="font-medium" htmlFor="horizonte">Horizonte de inversión: {horizonte} años</label>
              <input
                id="horizonte"
                type="range"
                min="1"
                max="30"
                value={horizonte}
                onChange={(e) => setHorizonte(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="font-medium" htmlFor="riesgo">Tolerancia al riesgo</label>
              <select
                id="riesgo"
                value={riesgo}
                onChange={(e) => setRiesgo(e.target.value)}
                className="w-full rounded-xl border p-3 bg-white"
              >
                <option value="bajo">Baja</option>
                <option value="moderado">Moderada</option>
                <option value="alto">Alta</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-medium" htmlFor="objetivo">Objetivo financiero</label>
              <select
                id="objetivo"
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
                className="w-full rounded-xl border p-3 bg-white"
              >
                <option value="preservacion">Preservación de capital</option>
                <option value="balance">Balance</option>
                <option value="crecimiento">Crecimiento</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-medium" htmlFor="filtro">Filtro moral católico</label>
              <select
                id="filtro"
                value={filtroCatolico}
                onChange={(e) => setFiltroCatolico(e.target.value)}
                className="w-full rounded-xl border p-3 bg-white"
              >
                <option value="si">Activado</option>
                <option value="no">Desactivado</option>
              </select>
            </div>

            <div className="rounded-2xl bg-stone-100 p-4 text-sm text-stone-700">
              El resultado se actualiza automáticamente cada vez que cambias una variable.
            </div>
          </section>

          <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">📈</span>
              <h2 className="text-xl font-semibold">Recomendación automatizada</h2>
            </div>

            <div className="rounded-2xl bg-stone-50 p-4 border">
              <p className="text-sm text-stone-500">Perfil calculado</p>
              <p className="text-3xl font-bold">{resultado.perfil}</p>
              <p className="text-sm text-stone-600 mt-1">Puntaje algorítmico: {resultado.score}</p>
              <p className="text-sm text-stone-700 mt-3">{resultado.explicacion}</p>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={resultado.recomendacion}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {resultado.recomendacion.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {resultado.recomendacion.map((item) => (
                <div key={item.name} className="flex justify-between border-b py-2 text-sm">
                  <span>{item.name}</span>
                  <span className="font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </section>
        </main>

        <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">🛡️</span>
            <h2 className="text-xl font-semibold">Filtro moral aplicado</h2>
          </div>

          {filtroCatolico === "si" ? (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {resultado.activosExcluidos.map((item) => (
                <div key={item} className="rounded-xl border bg-stone-50 p-3 text-sm text-center">
                  {item}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-stone-600">El filtro moral está desactivado para esta simulación.</p>
          )}

          <p className="text-sm text-stone-500">
            Nota: este prototipo tiene fines educativos. Los fondos utilizados son ejemplos representativos de inversión alineada con principios católicos y no constituyen una recomendación financiera oficial.
          </p>
        </section>

        <section className="rounded-2xl border bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-semibold">Pruebas internas del algoritmo</h2>
          <p className="text-sm text-stone-600">
            Estado general: {todasAprobadas ? "Aprobado" : "Revisar"}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-stone-100">
                  <th className="border p-2 text-left">Prueba</th>
                  <th className="border p-2 text-left">Esperado</th>
                  <th className="border p-2 text-left">Obtenido</th>
                  <th className="border p-2 text-left">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {pruebasInternas.map((prueba) => (
                  <tr key={prueba.prueba}>
                    <td className="border p-2">{prueba.prueba}</td>
                    <td className="border p-2">{String(prueba.esperado)}</td>
                    <td className="border p-2">{String(prueba.obtenido)}</td>
                    <td className="border p-2">{prueba.aprobado ? "✅ Aprobado" : "❌ Falló"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
