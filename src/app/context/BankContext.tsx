"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Transacao {
  id: string;
  tipo: "pix_enviado" | "pix_recebido";
  chave: string;
  valor: number;
  data: string;
}

interface BankContextType {
  saldo: number;
  historico: Transacao[];
  realizarPix: (chave: string, valor: number) => boolean;
  validarSenha: (senhaDigitada: string) => boolean;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export function BankProvider({ children }: { children: ReactNode }) {
  const [saldo, setSaldo] = useState(10000);
  const [historico, setHistorico] = useState<Transacao[]>([]);
  // Senha de transação fixa para testes (pode ser alterada)
  const [senhaTransacao] = useState("123");

  const validarSenha = (senhaDigitada: string): boolean => {
    return senhaDigitada === senhaTransacao;
  };

  const realizarPix = (chave: string, valor: number): boolean => {
    if (valor <= 0 || valor > saldo) {
      return false;
    }

    setSaldo((prevSaldo) => prevSaldo - valor);

    const novaTransacao: Transacao = {
      id: Math.random().toString(36).substr(2, 9),
      tipo: "pix_enviado",
      chave,
      valor,
      data: new Date().toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setHistorico((prev) => [novaTransacao, ...prev]);
    return true;
  };

  return (
    <BankContext.Provider value={{ saldo, historico, realizarPix, validarSenha }}>
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error("useBank deve ser usado dentro de um BankProvider");
  }
  return context;
}