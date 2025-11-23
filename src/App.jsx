import React, { useState } from "react";
import "./App.css";

function TabelaIMC() {
  return (
    <table style={{ borderCollapse: "collapse", marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Classificação</th>
          <th>IMC</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Abaixo do peso</td><td>Menor que 18,5</td></tr>
        <tr><td>Peso normal</td><td>18,5 – 24,9</td></tr>
        <tr><td>Sobrepeso</td><td>25 – 29,9</td></tr>
        <tr><td>Obesidade grau I</td><td>30 – 34,9</td></tr>
        <tr><td>Obesidade grau II</td><td>35 – 39,9</td></tr>
        <tr><td>Obesidade grau III (Mórbida)</td><td>40+</td></tr>
      </tbody>
    </table>
  );
}

function CampoPeso({ peso, setPeso }) {
  return (
    <div>
      <label>Peso (kg): </label>
      <input
        type="number"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />
    </div>
  );
}

function CampoAltura({ altura, setAltura }) {
  return (
    <div>
      <label>Altura (m): </label>
      <input
        type="number"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
      />
    </div>
  );
}

function BotaoCalcular({ peso, altura, setResultado }) {
  const calcular = () => {
    const p = Number(peso);
    const a = Number(altura);

    if (a > 0) {
      setResultado(p / (a * a));
    }
  };

  return (
    <div>
      <button onClick={calcular}>Calcular IMC</button>
    </div>
  );
}

function Resultado({ resultado }) {
  return (
    <div>
      <label>Resultado IMC: </label>
      <input
        type="text"
        value={resultado > 0 ? resultado.toFixed(2) : ""}
        readOnly
      />
    </div>
  );
}

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(0);

  return (
    <div className="app-container">
      <CampoPeso peso={peso} setPeso={setPeso} />
      <CampoAltura altura={altura} setAltura={setAltura} />
      <BotaoCalcular peso={peso} altura={altura} setResultado={setResultado} />
      <Resultado resultado={resultado} />
      <TabelaIMC />
    </div>
  );
}

