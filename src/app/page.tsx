"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import criarSessao, { removerSessao } from "./lib/session";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

const CONTA_FIXA = "2026";
const SENHA_FIXA = "123";

export default function Page() {
  const router = useRouter();
  const [senha, setSenha] = useState(false);

  function Autenticar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const conta = String(formData.get("conta") ?? "").trim();
    console.log(conta);
    const senhaStr = String(formData.get("senha") ?? "");
    console.log(senhaStr);

    if (!conta || !senhaStr) {
      alert("ta errado caba safado");
      return;
    }

    if (CONTA_FIXA !== conta || SENHA_FIXA !== senhaStr) {
      alert("pode não man");
      return;
    }
    criarSessao(CONTA_FIXA, SENHA_FIXA);
    router.push("/dashboard");
  }

  function logout() {
    removerSessao();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={Autenticar}
        className="w-full max-w-md space-y-6 rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl"
      >
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            NewBank
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Entre com sua conta e senha para acessar
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="Conta"
              className="mb-1 block text-sm font-medium text-slate-300"
            >
              CPF
            </label>
            <input
              id="Conta"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder-slate-500 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              name="conta"
              placeholder="Digite seu CPF"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="Senha"
              className="mb-1 block text-sm font-medium text-slate-300"
            >
              Senha
            </label>
            <div className="relative">
              <input
                id="Senha"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder-slate-500 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                type={senha ? "text" : "password"}
                name="senha"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setSenha((valorAtual) => !valorAtual)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 focus:outline-none"
              >
                {senha ? <Eye className="w-5 h-5" /> : <EyeClosed className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white shadow-md transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Entrar
          </button>

          <button
            type="reset"
            onClick={logout}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 font-semibold text-slate-300 shadow-sm transition-colors hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-600 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}