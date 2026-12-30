import { NextRequest, NextResponse } from 'next/server';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asTrimmedString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = asTrimmedString(body?.name);
    const email = asTrimmedString(body?.email);
    const subject = asTrimmedString(body?.subject);
    const message = asTrimmedString(body?.message);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Todos los campos son obligatorios' },
        { status: 400 }
      );
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim();
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL?.trim();

    if (!RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'El envío de correo no está configurado' },
        { status: 503 }
      );
    }

    if (!CONTACT_EMAIL) {
      return NextResponse.json(
        { error: 'El destinatario de contacto no está configurado' },
        { status: 503 }
      );
    }

    const { Resend } = await import('resend');
    const resend = new Resend(RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const result = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `[Contacto Portfolio] ${subject}`,
      html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
                .container { border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px; background: #fff; }
                .header { font-size: 18px; font-weight: 600; margin-bottom: 16px; color: #111; }
                .field { margin-bottom: 16px; }
                .label { font-weight: 600; font-size: 14px; color: #666; margin-bottom: 4px; }
                .value { font-size: 15px; color: #111; }
                .message { background: #f9fafb; padding: 12px; border-radius: 6px; white-space: pre-wrap; }
                .footer { margin-top: 24px; font-size: 13px; color: #666; text-align: center; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">Nuevo mensaje de contacto</div>
                
                <div class="field">
                  <div class="label">Nombre</div>
                  <div class="value">${safeName}</div>
                </div>
                
                <div class="field">
                  <div class="label">Email</div>
                  <div class="value">${safeEmail}</div>
                </div>
                
                <div class="field">
                  <div class="label">Asunto</div>
                  <div class="value">${safeSubject}</div>
                </div>
                
                <div class="field">
                  <div class="label">Mensaje</div>
                  <div class="message">${safeMessage}</div>
                </div>
                
                <div class="footer">
                  Mensaje recibido desde el formulario de contacto del portfolio
                </div>
              </div>
            </body>
          </html>
        `,
      text: `
          Nuevo mensaje de contacto
          
          Nombre: ${name}
          Email: ${email}
          Asunto: ${subject}
          
          Mensaje:
          ${message}
          
          ---
          Mensaje recibido desde el formulario de contacto del portfolio
        `,
    });

    if (result.error) {
      console.error('Contact form error:', result.error);
      return NextResponse.json(
        { error: 'Error al procesar la solicitud' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Mensaje enviado correctamente' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}
