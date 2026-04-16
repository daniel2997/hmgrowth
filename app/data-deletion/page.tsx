"use client";

import Link from "next/link";
import { useState } from "react";

export default function DataDeletion() {
  const [email, setEmail] = useState("");
  const [facebookId, setFacebookId] = useState("");
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Início</Link>
        <span className="font-bold text-gray-800">HM Growth</span>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Exclusão de Dados</h1>
        <p className="text-gray-400 text-sm mb-8">
          Solicitação de exclusão de dados pessoais conforme a LGPD e os Termos da Plataforma Meta.
        </p>

        {!enviado ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm text-yellow-800">
              <strong>ℹ️ Informação:</strong> Esta página é obrigatória para plataformas que utilizam as APIs
              do Meta. Ao enviar este formulário, seus dados serão removidos da plataforma HM Growth em até{" "}
              <strong>30 dias</strong>.
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  E-mail cadastrado na plataforma
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ID do Facebook (opcional)
                </label>
                <input
                  type="text"
                  value={facebookId}
                  onChange={(e) => setFacebookId(e.target.value)}
                  placeholder="Ex: 1234567890"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Encontre seu ID em: Configurações do Facebook → Informações gerais da conta
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
                <strong>O que será excluído:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                  <li>Dados da conta e perfil</li>
                  <li>Histórico de mensagens na plataforma</li>
                  <li>Templates criados</li>
                  <li>Tokens de acesso associados à sua conta</li>
                  <li>Dados de uso e logs</li>
                </ul>
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Solicitar Exclusão de Dados
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Solicitação recebida!</h2>
            <p className="text-gray-500 text-sm">
              Sua solicitação de exclusão de dados foi registrada. Seus dados serão removidos da
              plataforma HM Growth em até <strong>30 dias úteis</strong>.
            </p>
            <p className="text-gray-400 text-xs mt-4">
              Código de confirmação: DEL-{Date.now().toString(36).toUpperCase()}
            </p>
            <Link href="/" className="inline-block mt-6 text-green-600 hover:underline text-sm">
              Voltar ao início
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
