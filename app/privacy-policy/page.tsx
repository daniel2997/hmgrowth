import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Início</Link>
        <span className="font-bold text-gray-800">HM Growth</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Política de Privacidade</h1>
        <p className="text-gray-400 text-sm mb-8">Última atualização: 16 de abril de 2026</p>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6 text-gray-600 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Quem somos</h2>
            <p>
              A <strong>HM Growth</strong> é uma plataforma de gestão de comunicação via WhatsApp Business,
              desenvolvida para auxiliar empresas a gerenciar suas contas e enviar mensagens de forma profissional
              através da API oficial do WhatsApp (Meta Platforms, Inc.).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Dados que coletamos</h2>
            <p>Coletamos os seguintes tipos de dados:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Informações da conta do Facebook/Meta utilizadas para autenticação (nome, e-mail, ID)</li>
              <li>Dados da conta WhatsApp Business (nome da empresa, número de telefone, ID da WABA)</li>
              <li>Histórico de mensagens enviadas e recebidas através da plataforma</li>
              <li>Dados de uso da plataforma (logs de acesso, ações realizadas)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">3. Como usamos seus dados</h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Fornecer e melhorar os serviços da plataforma HM Growth</li>
              <li>Enviar e receber mensagens WhatsApp em seu nome, mediante autorização</li>
              <li>Gerenciar templates de mensagem aprovados pela Meta</li>
              <li>Garantir a segurança e integridade da plataforma</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Compartilhamento de dados</h2>
            <p>
              Seus dados podem ser compartilhados com:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li><strong>Meta Platforms, Inc.</strong> — para autenticação e uso das APIs do WhatsApp Business</li>
              <li><strong>Parceiros de infraestrutura</strong> (ex: Vercel, provedores de cloud) — para hospedagem da plataforma</li>
            </ul>
            <p className="mt-2">
              Não vendemos, alugamos ou compartilhamos seus dados com terceiros para fins comerciais.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Retenção de dados</h2>
            <p>
              Mantemos seus dados enquanto sua conta estiver ativa. Você pode solicitar a exclusão a qualquer momento
              através da nossa{" "}
              <Link href="/data-deletion" className="text-green-600 underline">
                página de exclusão de dados
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Seus direitos</h2>
            <p>Você tem direito a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Acessar os dados que temos sobre você</li>
              <li>Corrigir dados incorretos</li>
              <li>Solicitar a exclusão de seus dados</li>
              <li>Revogar o acesso da plataforma à sua conta Meta/WhatsApp a qualquer momento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acesso não
              autorizado, alteração, divulgação ou destruição, incluindo criptografia em trânsito (HTTPS/TLS) e
              em repouso.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">8. Política de dados do Facebook/Meta</h2>
            <p>
              O uso de dados obtidos via APIs do Meta está sujeito à{" "}
              <span className="text-green-600">Política de Dados do Meta</span> e às{" "}
              <span className="text-green-600">Políticas da Plataforma Meta</span>. Não utilizamos dados das APIs
              da Meta para fins não autorizados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">9. Contato</h2>
            <p>
              Para dúvidas sobre esta Política de Privacidade ou para exercer seus direitos, entre em contato:
            </p>
            <div className="mt-2 bg-gray-50 rounded-lg p-3 font-mono text-xs">
              E-mail: henri9622@gmail.com
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
