import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const token = process.env.WHATSAPP_TOKEN;
  const businessId = process.env.WHATSAPP_BUSINESS_ID;

  if (!token || !businessId || token === "SEU_TOKEN_AQUI") {
    return NextResponse.json(
      { error: "Token do WhatsApp não configurado." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/v22.0/${businessId}/message_templates?fields=id,name,category,language,status,components`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Erro ao buscar templates." },
        { status: response.status }
      );
    }

    const templates = (data.data || []).map((t: {
      id: string;
      name: string;
      category: string;
      language: string;
      status: string;
      components?: Array<{ type: string; text?: string }>;
    }) => ({
      id: t.id,
      name: t.name,
      category: t.category,
      language: t.language,
      status: t.status,
      body: t.components?.find((c) => c.type === "BODY")?.text || "",
    }));

    return NextResponse.json({ templates });
  } catch (err) {
    console.error("Erro ao buscar templates:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const token = process.env.WHATSAPP_TOKEN;
  const businessId = process.env.WHATSAPP_BUSINESS_ID;

  if (!token || !businessId || token === "SEU_TOKEN_AQUI") {
    return NextResponse.json(
      { error: "Token do WhatsApp não configurado." },
      { status: 503 }
    );
  }

  try {
    const { name, category, language, body } = await req.json();

    if (!name || !category || !language || !body) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://graph.facebook.com/v22.0/${businessId}/message_templates`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          category,
          language,
          components: [
            {
              type: "BODY",
              text: body,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Erro ao criar template." },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, templateId: data.id });
  } catch (err) {
    console.error("Erro ao criar template:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
