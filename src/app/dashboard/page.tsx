"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "../components/sidebar";
import { useBank } from "../context/BankContext";

export default function Dashboard() {
  const [mostrarSaldo, setMostrarSaldo] = useState(true);
  const { saldo } = useBank();

  const saldoFormatado = saldo.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6 overflow-y-auto">
        {/* Perfil */}
        <div className="flex items-center justify-between w-full mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-300 border border-slate-700 shadow-sm">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Olá, Rickelme</p>
              <Link href="/perfil"className="text-xs text-slate-400">perfil</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 max-w-md w-full mx-auto">
          {/* Card do Saldo */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center shadow-xl w-full">
            <span className="text-sm font-medium text-slate-400 mb-2">Saldo Disponível</span>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold tracking-tight text-white">
                {mostrarSaldo ? saldoFormatado : "••••••••"}
              </span>

              <button
                onClick={() => setMostrarSaldo(!mostrarSaldo)}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors focus:outline-none"
                title={mostrarSaldo ? "Ocultar saldo" : "Mostrar saldo"}
              >
                {mostrarSaldo ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.98-1.063c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21f-3-3m-1.414-1.414L3 3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Botões de Ações Rápidas */}
          <div className="flex justify-around items-start w-full px-2">
            {/* Botão Pix */}
            <div className="flex flex-col items-center gap-2">
              <Link
                href="/pix"
                className="flex items-center justify-center h-14 w-14 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-emerald-400 hover:text-emerald-300 transition-all shadow-md focus:outline-none"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </Link>
              <span className="text-xs font-medium text-slate-300 text-center">Pix</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}