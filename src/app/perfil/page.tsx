"use client";

import { useState } from "react";
import Sidebar from "../components/sidebar";

export default function Profile() {
  const [mostrarCpf, setMostrarCpf] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [copiado, setCopiado] = useState(false);

  // Dados simulados do usuário
  const usuario = {
    nome: "Rickelme",
    cpf: "2026",
    agencia: "0001",
    conta: "987654-3",
    senha: "123",
    chavePix: "rickelme.dev@email.com",
  };

  const handleCopiarPix = () => {
    navigator.clipboard.writeText(usuario.chavePix);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6 overflow-y-auto">
        {/* Cabeçalho de Perfil */}
        <div className="flex items-center justify-between w-full mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-300 border border-slate-700 shadow-sm">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Olá, {usuario.nome}</p>
              <p className="text-xs text-slate-400">Perfil</p>
            </div>
          </div>
        </div>

        {/* Card Principal de Informações */}
        <div className="flex flex-col gap-6 max-w-md w-full mx-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-5 shadow-xl w-full">
            <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3">
              Dados da Conta
            </h2>

            {/* Agência e Conta */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 mb-1">Agência</span>
                <span className="text-sm font-semibold text-white tracking-wide">{usuario.agencia}</span>
              </div>
              <div className="flex flex-col bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 mb-1">Conta Corrente</span>
                <span className="text-sm font-semibold text-white tracking-wide">{usuario.conta}</span>
              </div>
            </div>

            {/* CPF (Protegido) */}
            <div className="flex items-center justify-between bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">CPF</span>
                <span className="text-sm font-semibold text-white tracking-wider">
                  {mostrarCpf ? usuario.cpf : "•••.***.***-••"}
                </span>
              </div>
              <button
                onClick={() => setMostrarCpf(!mostrarCpf)}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors focus:outline-none"
                title={mostrarCpf ? "Ocultar CPF" : "Mostrar CPF"}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mostrarCpf ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.98-1.063c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21f-3-3m-1.414-1.414L3 3" />
                  )}
                </svg>
              </button>
            </div>

            {/* Senha (Protegida) */}
            <div className="flex items-center justify-between bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-1">Senha de Acesso</span>
                <span className="text-sm font-semibold text-white tracking-widest">
                  {mostrarSenha ? usuario.senha : "••••••••••••"}
                </span>
              </div>
              <button
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors focus:outline-none"
                title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mostrarSenha ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.98-1.063c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21f-3-3m-1.414-1.414L3 3" />
                  )}
                </svg>
              </button>
            </div>

            {/* Chave Pix Própria */}
            <div className="flex items-center justify-between bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-slate-400 mb-1">Chave Pix Cadastrada</span>
                <span className="text-sm font-semibold text-emerald-400 truncate">
                  {usuario.chavePix}
                </span>
              </div>
              <button
                onClick={handleCopiarPix}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors focus:outline-none shrink-0 ml-2"
                title="Copiar Chave Pix"
              >
                {copiado ? (
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}