import { NextRequest, NextResponse } from "next/server";

// GET — verificação do webhook pela Meta (obrigatório)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const verifyToken = process.env.WEBHOOK_VERIFY_TOKEN || "hmgrowth_verify_token";

  if (mode === "subscribe" && token === verifyToken) {
    console.log("Webhook verificado com sucesso!");
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Token inválido." }, { status: 403 });
}

// POST — recebe eventos do WhatsApp
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("Evento WhatsApp recebido:", JSON.stringify(body, null, 2));

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;

    if (value?.messages) {
      for (const message of value.messages) {
        console.log(`Nova mensagem de ${message.from}: ${message.text?.body || "(mídia)"}`);
      }
    }

    if (value?.statuses) {
      for (const status of value.statuses) {
        console.log(`Status da mensagem ${status.id}: ${status.status}`);
      }
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err) {
    console.error("Erro no webhook:", err);
    return NextResponse.json({ error: "Erro ao processar webhook." }, { status: 500 });
  }
}
