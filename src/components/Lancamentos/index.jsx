import { useState } from "react";
import azul from "../../assets/azul.png";
import vermelho from "../../assets/vermelho.png";
import marrom from "../../assets/marrom.png";
import base from "../../assets/base.png";

function Lancamentos() {
  const [cor, setCor] = useState(vermelho);

  return (
    <>
      <h2>Lançamentos</h2>
      <img src={cor} alt="" />

      <button onClick={() => setCor(vermelho)}>Vermelho</button>
      <button onClick={() => setCor(azul)}>Azul</button>
      <button onClick={() => setCor(marrom)}>Marrom</button>
      <button onClick={() => setCor(base)}>Base</button>
    </>
  );
}

export default Lancamentos;
