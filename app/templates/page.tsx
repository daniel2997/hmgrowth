"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Template = {
  id: string;
  name: string;
  category: string;
  language: string;
  status: string;
  body: string;
};

const TEMPLATE_CATEGORIES = ["MARKETING", "UTILITY", "AUTHENTICATION"];
const TEMPLATE_LANGUAGES = [
  { code: "pt_BR", label: "Português (Brasil)" },
  { code: "en_US", label: "English (US)" },
  { code: "es", label: "Español" },
];

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resultado, setResultado] = useState<{ ok: boolean; msg: string } | null>(null);

  const [novoTemplate, setNovoTemplate] = useState({
    name: "",
    category: "UTILITY",
    language: "pt_BR",
    body: "",
  });

  useEffect(() => {
    carregarTemplates();
  }, []);

  async function carregarTemplates() {
    setLoading(true);
    try {
      const res = await fetch("/api/templates");
      const data = await res.json();
      if (data.templates) {
        setTemplates(data.templates);
      }
    } catch {
      setTemplates([
        {
          id: "1",
          name: "boas_vindas",
          category: "UTILITY",
          language: "pt_BR",
          status: "APPROVED",
          body: "Olá! Bem-vindo à HM Growth. Como podemos te ajudar hoje?",
        },
        {
          id: "2",
          name: "confirmacao_pedido",
          category: "UTILITY",
          language: "pt_BR",
          status: "APPROVED",
          body: "Seu pedido {{1}} foi confirmado! Previsão de entrega: {{2}}.",
        },
        {
          id: "3",
          name: "promocao_especial",
          category: "MARKETING",
          language: "pt_BR",
          status: "PENDING",
          body: "Aproveite nossa promoção especial! Use o código {{1}} e ganhe {{2}}% de desconto.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleCriarTemplate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setResultado(null);

    try {
      const res = await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoTemplate),
      });
      const data = await res.json();

      if (res.ok) {
        setResultado({ ok: true, msg: "Template criado com sucesso!" });
        setShowForm(false);
        setNovoTemplate({ name: "", category: "UTILITY", language: "pt_BR", body: "" });
        carregarTemplates();
      } else {
        setResultado({ ok: false, msg: data.error || "Erro ao criar template." });
      }
    } catch {
      setResultado({ ok: false, msg: "Erro de conexão." });
    } finally {
      setSaving(false);
    }
  }

  function statusColor(status: string) {
    if (status === "APPROVED") return "bg-green-100 text-green-700";
    if (status === "PENDING") return "bg-yellow-100 text-yellow-700";
    if (status === "REJECTED") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  }

  function statusLabel(status: string) {
    if (status === "APPROVED") return "Aprovado";
    if (status === "PENDING") return "Pendente";
    if (status === "REJECTED") return "Rejeitado";
    return status;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-500 hover:text-gray-700">
          ← Voltar
        </Link>
        <div className="flex items-center gap-2">
          <div className="bg-green-500 rounded-full p-1.5">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>
          <span className="font-bold text-gray-800">HM Growth</span>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Templates de Mensagem</h1>
            <p className="text-gray-500 text-sm">Gerencie os modelos de mensagem aprovados pela Meta.</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-5 rounded-lg text-sm transition-colors"
          >
            + Novo Template
          </button>
        </div>

        {/* Formulário novo template */}
        {showForm && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="font-semibold text-gray-800 mb-4">Criar Novo Template</h2>
            <form onSubmit={handleCriarTemplate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Template</label>
                  <input
                    type="text"
                    value={novoTemplate.name}
                    onChange={(e) => setNovoTemplate({ ...novoTemplate, name: e.target.value.toLowerCase().replace(/\s/g, "_") })}
                    placeholder="ex: boas_vindas"
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <p className="text-xs text-gray-400 mt-1">Apenas letras minúsculas e underscore</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                  <select
                    value={novoTemplate.category}
                    onChange={(e) => setNovoTemplate({ ...novoTemplate, category: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    {TEMPLATE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Idioma</label>
                  <select
                    value={novoTemplate.language}
                    onChange={(e) => setNovoTemplate({ ...novoTemplate, language: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  >
                    {TEMPLATE_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>{lang.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Corpo da Mensagem</label>
                <textarea
                  value={novoTemplate.body}
                  onChange={(e) => setNovoTemplate({ ...novoTemplate, body: e.target.value })}
                  placeholder="Olá {{1}}, seu pedido {{2}} foi confirmado!"
                  required
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                />
                <p className="text-xs text-gray-400 mt-1">Use {'{{1}}'}, {'{{2}}'} para variáveis dinâmicas</p>
              </div>

              {resultado && (
                <div className={`rounded-lg p-3 text-sm ${resultado.ok ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {resultado.ok ? "✅ " : "❌ "}{resultado.msg}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-semibold py-2 px-5 rounded-lg text-sm transition-colors"
                >
                  {saving ? "Salvando..." : "Criar Template"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-5 rounded-lg text-sm transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Templates */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Carregando templates...</div>
          ) : templates.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <p>Nenhum template encontrado.</p>
              <p className="text-sm mt-1">Crie seu primeiro template acima.</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-gray-600 font-medium">Nome</th>
                  <th className="text-left px-6 py-3 text-gray-600 font-medium">Categoria</th>
                  <th className="text-left px-6 py-3 text-gray-600 font-medium">Idioma</th>
                  <th className="text-left px-6 py-3 text-gray-600 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {templates.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-800">{t.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5 truncate max-w-xs">{t.body}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{t.category}</td>
                    <td className="px-6 py-4 text-gray-600">{t.language}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor(t.status)}`}>
                        {statusLabel(t.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
