import Link from "next/link";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">← Início</Link>
        <span className="font-bold text-gray-800">HM Growth</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Termos de Uso</h1>
        <p className="text-gray-400 text-sm mb-8">Última atualização: 16 de abril de 2026</p>

        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6 text-gray-600 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Aceitação dos Termos</h2>
            <p>
              Ao utilizar a plataforma HM Growth, você concorda com estes Termos de Uso. Caso não concorde,
              não utilize a plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Descrição do Serviço</h2>
            <p>
              A HM Growth é uma plataforma (Tech Provider) que permite a empresas gerenciar suas contas
              WhatsApp Business através da API oficial do Meta. O serviço inclui:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Conexão e gerenciamento de contas WhatsApp Business (WABA)</li>
              <li>Envio e recebimento de mensagens via WhatsApp Cloud API</li>
              <li>Criação e gerenciamento de templates de mensagem</li>
              <li>Relatórios e análises de comunicação</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">3. Responsabilidades do Usuário</h2>
            <p>Você é responsável por:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Manter a confidencialidade das suas credenciais de acesso</li>
              <li>Usar a plataforma em conformidade com as Políticas da Plataforma Meta e os Termos do WhatsApp Business</li>
              <li>Obter consentimento adequado dos destinatários antes de enviar mensagens</li>
              <li>Não enviar spam, conteúdo ilegal ou mensagens enganosas</li>
              <li>Manter atualizadas suas informações cadastrais</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Uso Permitido</h2>
            <p>
              A plataforma deve ser usada exclusivamente para fins legítimos de comunicação empresarial,
              conforme as diretrizes do WhatsApp Business e da Meta. É expressamente proibido:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Enviar mensagens não solicitadas em massa (spam)</li>
              <li>Usar a plataforma para atividades ilegais ou fraudulentas</li>
              <li>Violar os direitos de privacidade de terceiros</li>
              <li>Tentar acessar dados de outros usuários da plataforma</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Conformidade com as Políticas da Meta</h2>
            <p>
              Como Tech Provider credenciado pela Meta, a HM Growth opera em conformidade com:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Meta Platform Terms</li>
              <li>WhatsApp Business Policy</li>
              <li>WhatsApp Commerce Policy</li>
              <li>Meta Advertising Standards</li>
            </ul>
            <p className="mt-2">
              Os usuários devem também respeitar todas as políticas acima ao utilizar a plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Limitação de Responsabilidade</h2>
            <p>
              A HM Growth não se responsabiliza por interrupções nas APIs do Meta, bloqueios de contas WhatsApp
              por violação das políticas da Meta, ou por danos indiretos resultantes do uso da plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Suspensão e Encerramento</h2>
            <p>
              Reservamo-nos o direito de suspender ou encerrar o acesso de qualquer usuário que viole estes
              termos, as políticas da Meta, ou por qualquer outro motivo justificado.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">8. Alterações nos Termos</h2>
            <p>
              Podemos atualizar estes Termos a qualquer momento. Notificaremos os usuários sobre mudanças
              significativas. O uso continuado da plataforma após as alterações implica na aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">9. Foro</h2>
            <p>
              Estes Termos são regidos pelas leis brasileiras. Eventuais disputas serão resolvidas no foro
              da comarca de Uberlândia – MG, conforme previsto no Código de Defesa do Consumidor.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">10. Contato</h2>
            <div className="mt-2 bg-gray-50 rounded-lg p-3 font-mono text-xs">
              E-mail: henri9622@gmail.com
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
