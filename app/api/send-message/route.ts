import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { telefone, mensagem } = await req.json();

    if (!telefone || !mensagem) {
      return NextResponse.json(
        { error: "Telefone e mensagem são obrigatórios." },
        { status: 400 }
      );
    }

    const token = process.env.WHATSAPP_TOKEN;
    const phoneId = process.env.WHATSAPP_PHONE_ID;

    if (!token || !phoneId || token === "SEU_TOKEN_AQUI") {
      return NextResponse.json(
        { error: "Token do WhatsApp não configurado. Preencha o .env.local." },
        { status: 503 }
      );
    }

    const numero = telefone.replace(/\D/g, "");
    const numeroFormatado = numero.startsWith("55") ? numero : `55${numero}`;

    const response = await fetch(
      `https://graph.facebook.com/v22.0/${phoneId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: numeroFormatado,
          type: "text",
          text: { body: mensagem },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Erro ao enviar mensagem." },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, messageId: data.messages?.[0]?.id });
  } catch (err) {
    console.error("Erro ao enviar mensagem:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
