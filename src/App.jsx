import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

export default function App() {
  const [jogos, setJogos] = useState([]);
  const [nomeCliente, setNomeCliente] = useState("");
  const [jogoSelecionado, setJogoSelecionado] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarJogos();
  }, []);

  async function carregarJogos() {
    setLoading(true);

    const { data, error } = await supabase
      .from("jogos")
      .select("*")
      .order("nome");

    if (error) {
      console.error(error);
      alert("Erro ao carregar jogos");
    } else {
      setJogos(data || []);
    }

    setLoading(false);
  }

  async function alugarJogo() {
    if (!nomeCliente.trim()) {
      alert("Digite seu nome");
      return;
    }

    if (!jogoSelecionado) {
      alert("Selecione um jogo");
      return;
    }

    try {
      const { error: aluguelError } = await supabase
        .from("alugueis")
        .insert({
          jogo_id: jogoSelecionado.id,
          nome_cliente: nomeCliente,
        });

      if (aluguelError) throw aluguelError;

      const { error: jogoError } = await supabase
        .from("jogos")
        .update({ disponivel: false })
        .eq("id", jogoSelecionado.id);

      if (jogoError) throw jogoError;

      alert("Jogo alugado com sucesso!");

      setNomeCliente("");
      setJogoSelecionado(null);

      carregarJogos();
    } catch (error) {
      console.error(error);
      alert("Erro ao realizar aluguel.");
    }
  }

  if (loading) {
    return (
      <div className="container">
        <h1>Carregando jogos...</h1>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>🎮 Locadora de Jogos</h1>

      <button
             onClick={(e) => {
              e.stopPropagation()
              window.open("https://youtu.be/aG9NM_gLtbA", "_blank")
              }}
              >
              não clique aqui
              </button>

      <input
        type="text"
        placeholder="Nome do cliente"
        value={nomeCliente}
        onChange={(e) => setNomeCliente(e.target.value)}
      />

      {jogoSelecionado && (
        <div className="selected-box">
          🎮 Jogo selecionado: <b>{jogoSelecionado.nome}</b>
        </div>
      )}

      <button
        className="alugar-btn"
        onClick={alugarJogo}
        disabled={!jogoSelecionado}
      >
        Alugar jogo selecionado
      </button>

      <div className="grid">
        {jogos.map((jogo) => (
          <div
            key={jogo.id}
            className={`card ${
              jogoSelecionado?.id === jogo.id ? "selected" : ""
            }`}
            onClick={() => {
              if (jogo.disponivel) {
                setJogoSelecionado(jogo);
              }
            }}
          >
            <img src={jogo.imagem} alt={jogo.nome} />

            <h2>{jogo.nome}</h2>

            <p>{jogo.genero}</p>

            <p>
              {Number(jogo.preco).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            {jogo.disponivel ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setJogoSelecionado(jogo);
                }}
              >
                Selecionar
              </button>
            ) : (
              <button disabled>Alugado</button>
            )}
            
          </div>
        ))}
      </div>
    </div>
  );
}