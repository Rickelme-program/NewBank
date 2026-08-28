"use client";

import { useRouter } from "next/navigation";
import Sidebar from "../components/sidebar";
import { useBank } from "../context/BankContext";

export default function HistoricoPage() {
  const { historico } = useBank();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6 overflow-y-auto">
        <div className="max-w-md w-full mx-auto flex flex-col gap-6">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl w-full">
            <h1 className="text-xl font-bold text-white mb-1">Histórico de transferências</h1>
            <p className="text-xs text-slate-400 mb-6">
              Acompanhe todas as suas transferências e pagamentos 
            </p>

            {historico.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                <svg className="w-10 h-10 text-slate-600 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium text-slate-300">Sem histórico disponível</p>
                <p className="text-xs text-slate-500">Suas transações recentes aparecerão aqui.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {historico.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-rose-950/50 text-rose-400 border border-rose-900/40">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-white truncate max-w-37.5">
                          Pix para: {item.chave}
                        </span>
                        <span className="text-[11px] text-slate-500">{item.data}</span>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-rose-400">
                      - {item.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}