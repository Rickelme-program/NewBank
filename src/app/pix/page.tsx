"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/sidebar";
import { useBank } from "../context/BankContext";

export default function PixPage() {
  const router = useRouter();
  const { saldo, realizarPix, validarSenha } = useBank();

  const [chave, setChave] = useState("");
  const [valor, setValor] = useState("");
  const [senha, setSenha] = useState("");
  const [etapa, setEtapa] = useState<"dados" | "senha">("dados");
  const [mensagem, setMensagem] = useState<{ tipo: "sucesso" | "erro"; texto: string } | null>(null);

  const handleAvancarParaSenha = (e: React.FormEvent) => {
    e.preventDefault();
    setMensagem(null);

    const valorNumerico = parseFloat(valor.replace(",", "."));

    if (!chave.trim()) {
      setMensagem({ tipo: "erro", texto: "Informe uma chave Pix válida." });
      return;
    }

    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      setMensagem({ tipo: "erro", texto: "Informe um valor válido maior que zero." });
      return;
    }

    if (valorNumerico > saldo) {
      setMensagem({ tipo: "erro", texto: "Saldo insuficiente para realizar essa transação." });
      return;
    }

    setEtapa("senha");
  };

  const handleConfirmarPix = (e: React.FormEvent) => {
    e.preventDefault();
    setMensagem(null);

    if (!validarSenha(senha)) {
      setMensagem({ tipo: "erro", texto: "Senha incorreta. Tente novamente." });
      return;
    }

    const valorNumerico = parseFloat(valor.replace(",", "."));
    const sucesso = realizarPix(chave, valorNumerico);

    if (sucesso) {
      setMensagem({
        tipo: "sucesso",
        texto: `Pix de R$ ${valorNumerico.toFixed(2)} enviado com sucesso!`,
      });
      setChave("");
      setValor("");
      setSenha("");
      setEtapa("dados");

      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } else {
      setMensagem({ tipo: "erro", texto: "Falha ao processar a transação." });
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6 overflow-y-auto">
        <div className="max-w-md w-full mx-auto flex flex-col gap-6">
          <button
            onClick={() => {
              if (etapa === "senha") {
                setEtapa("dados");
                setMensagem(null);
              } else {
                router.back();
              }
            }}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-fit"
          >
            ← Voltar
          </button>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h1 className="text-xl font-bold text-white mb-1">Área Pix</h1>
            <p className="text-xs text-slate-400 mb-6">
              Saldo disponível:{" "}
              <span className="text-emerald-400 font-semibold">
                {saldo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </span>
            </p>

            {mensagem && (
              <div
                className={`p-3 rounded-lg text-sm mb-4 border ${
                  mensagem.tipo === "sucesso"
                    ? "bg-emerald-950/50 border-emerald-800 text-emerald-300"
                    : "bg-rose-950/50 border-rose-800 text-rose-300"
                }`}
              >
                {mensagem.texto}
              </div>
            )}

            {etapa === "dados" && (
              <form onSubmit={handleAvancarParaSenha} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Chave Pix
                  </label>
                  <input
                    type="text"
                    placeholder="CPF, E-mail, Telefone ou Chave aleatória"
                    value={chave}
                    onChange={(e) => setChave(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Valor (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium p-3 rounded-lg transition-colors focus:outline-none"
                >
                  Continuar
                </button>
              </form>
            )}

            {etapa === "senha" && (
              <form onSubmit={handleConfirmarPix} className="flex flex-col gap-4">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 mb-2">
                  <p className="text-xs text-slate-400">Confirmando transferência:</p>
                  <p className="text-sm font-semibold text-white">
                    R$ {parseFloat(valor.replace(",", ".")).toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-400 truncate">Para: {chave}</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Digite seu PIN
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="••••"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-center text-lg tracking-widest text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEtapa("dados");
                      setSenha("");
                      setMensagem(null);
                    }}
                    className="w-1/3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium p-3 rounded-lg transition-colors"
                  >
                    Alterar
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium p-3 rounded-lg transition-colors"
                  >
                    Confirmar Pix
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}