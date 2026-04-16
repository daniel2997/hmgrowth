import Link from "next/link";

export default function Sobre() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Início</Link>
        <span className="font-bold text-gray-800">HM Growth</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Sobre a Empresa</h1>
        <p className="text-gray-400 text-sm mb-8">Informações institucionais e dados da empresa responsável pela plataforma HM Growth.</p>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6 text-sm text-gray-600">

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Dados da Empresa</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Razão Social</p>
                <p className="font-semibold text-gray-800">HM GROWTH LTDA</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Nome Fantasia</p>
                <p className="font-semibold text-gray-800">HM Growth</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">CNPJ</p>
                <p className="font-semibold text-gray-800">52.350.353/0001-15</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Situação Cadastral</p>
                <p className="font-semibold text-green-600">ATIVA</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Natureza Jurídica</p>
                <p className="font-semibold text-gray-800">Sociedade Empresária Limitada (LTDA)</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Data de Abertura</p>
                <p className="font-semibold text-gray-800">28/09/2023</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Porte</p>
                <p className="font-semibold text-gray-800">Microempresa (ME)</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Atividade Principal</p>
                <p className="font-semibold text-gray-800">Promoção de vendas (73.19-0-02)</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Endereço</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-800">
                R. Ruth Rocha, 93, APT 704 BLOCO 02<br />
                Minas Gerais<br />
                Uberlândia – MG<br />
                CEP: 38.402-758<br />
                Brasil
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Contato</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">E-mail</p>
                <a href="mailto:henri9622@gmail.com" className="font-semibold text-green-600 hover:underline">
                  henri9622@gmail.com
                </a>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Telefone</p>
                <a href="tel:+5534981177275" className="font-semibold text-gray-800 hover:underline">
                  (34) 9811-7275
                </a>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 uppercase font-medium mb-1">Site</p>
                <a href="https://hmgrowth.com.br" className="font-semibold text-green-600 hover:underline">
                  hmgrowth.com.br
                </a>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Sobre a Plataforma</h2>
            <p className="leading-relaxed">
              A <strong>HM Growth</strong> é uma plataforma de gestão de comunicação via WhatsApp Business,
              desenvolvida pela <strong>HM Growth Ltda</strong>. Somos um provedor de tecnologia (Tech Provider)
              credenciado pela Meta, oferecendo às empresas uma solução completa para gerenciar suas contas
              WhatsApp Business, enviar mensagens e criar templates aprovados pela Meta.
            </p>
            <p className="leading-relaxed mt-3">
              Nossa missão é simplificar a comunicação empresarial via WhatsApp, permitindo que negócios
              de todos os tamanhos se conectem com seus clientes de forma profissional e eficiente através
              da API oficial do WhatsApp Business.
            </p>
          </section>

          <div className="pt-4 border-t border-gray-100 flex gap-4 text-xs text-gray-400">
            <Link href="/privacy-policy" className="hover:text-green-600 underline">Política de Privacidade</Link>
            <Link href="/terms" className="hover:text-green-600 underline">Termos de Uso</Link>
            <Link href="/data-deletion" className="hover:text-green-600 underline">Exclusão de Dados</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
