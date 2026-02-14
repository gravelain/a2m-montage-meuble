// La route API utilisant nodemailer + resend (ancienne version avant optimisation)

// import { NextRequest, NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// type FormData = {
//   name: string;
//   email: string;
//   phone?: string;
//   service: string;
//   message: string;
// };

// export async function POST(req: NextRequest) {
//   try {
//     const data: FormData = await req.json();

//     if (!data.name || !data.email || !data.service || !data.message) {
//       return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
//     }

//     // 📧 Email admin
//     await resend.emails.send({
//       from: `AMINA Montage <${process.env.FROM_EMAIL}>`,
//       to: process.env.ADMIN_EMAIL!,
//       subject: `Nouvelle demande de devis — ${data.service}`,
//       replyTo: data.email,
//       html: `
//         <div style="font-family:Arial;padding:24px;background:#f3f4f6">
//           <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px">
//             <h2 style="color:#2563eb">Nouvelle demande de devis</h2>

//             <p><strong>Nom :</strong> ${data.name}</p>
//             <p><strong>Email :</strong> ${data.email}</p>
//             <p><strong>Téléphone :</strong> ${data.phone || "-"}</p>
//             <p><strong>Service :</strong> ${data.service}</p>

//             <div style="margin-top:16px;padding:16px;background:#f9fafb;border-radius:8px">
//               ${data.message}
//             </div>
//           </div>
//         </div>
//       `,
//     });

//     // 📧 Email confirmation client
//     await resend.emails.send({
//       from: `AMINA Montage <${process.env.FROM_EMAIL}>`,
//       to: data.email,
//       subject: "Confirmation de votre demande de devis",
//       html: `
//         <div style="font-family:Arial,sans-serif;padding:24px;background:#f9fafb">
//         <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px;border:1px solid #e5e7eb">
//           <h2 style="color:#2563eb;margin-bottom:16px">
//             📩 Confirmation de votre demande de devis
//           </h2>

//           <p>Bonjour <strong>${data.name}</strong>,</p>

//           <p>
//             Nous avons bien reçu votre demande concernant :
//             <strong>${data.service}</strong>.
//           </p>

//           <p>
//             Notre équipe vous répondra sous 24h.
//           </p>

//           <p>
//             <strong>Votre message :</strong>
//           </p>
//           <div style="margin-top:16px;padding:16px;background:#f3f4f6;border-radius:8px">
//             ${data.message}
//           </div>

//           <hr style="margin:20px 0;border:none;border-top:1px solid #e5e7eb"/>

//           <p style="font-size:14px;color:#6b7280">
//             Merci pour votre confiance.
//             <br/>
//             <strong>AMINA Montage de Meubles</strong>
//           </p>
//         </div>
//       </div>
//       `,
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
//   }
// }

// La route API utilisant nodemailer + gmail (envoie en parallèle + templates optimisés)
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type FormData = {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
};

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const data: FormData = await req.json();

    if (!data.name || !data.email || !data.service || !data.message) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    await transporter.verify();

    const adminHTML = `
      <div style="font-family:Arial,sans-serif;padding:24px;background:#f9fafb">
        <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px;border:1px solid #e5e7eb">
          <h2 style="color:#2563eb;margin-bottom:16px">Nouvelle demande de devis</h2>
          <p><strong>Nom :</strong> ${data.name}</p>
          <p><strong>Email :</strong> ${data.email}</p>
          <p><strong>Téléphone :</strong> ${data.phone || "-"}</p>
          <p><strong>Service :</strong> ${data.service}</p>
          <div style="margin-top:16px;padding:16px;background:#f3f4f6;border-radius:8px">
            ${data.message}
          </div>
        </div>
      </div>
    `;

    const clientHTML = `
      <div style="font-family:Arial,sans-serif;padding:24px;background:#f9fafb">
        <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px;border:1px solid #e5e7eb">
          <h2 style="color:#2563eb;margin-bottom:16px">Confirmation de votre demande</h2>
          <p>Bonjour <strong>${data.name}</strong>,</p>
          <p>Nous avons bien reçu votre demande concernant <strong>${data.service}</strong>.</p>
          <p>Notre équipe vous répondra sous 24h.</p>
          <p><strong>Votre message :</strong></p>
          <div style="margin-top:16px;padding:16px;background:#f3f4f6;border-radius:8px">
            ${data.message}
          </div>
          <hr style="margin:20px 0;border:none;border-top:1px solid #e5e7eb"/>
          <p style="font-size:14px;color:#6b7280">
            Merci pour votre confiance.<br/>
            <strong>AMINA Montage de Meubles</strong>
          </p>
        </div>
      </div>
    `;

    const adminMail = transporter.sendMail({
      from: `"AMINA Montage" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `Nouvelle demande de devis — ${data.service}`,
      html: adminHTML,
      replyTo: data.email,
    });

    const clientMail = transporter.sendMail({
      from: `"AMINA Montage" <${process.env.SMTP_USER}>`,
      to: data.email,
      subject: "Confirmation de votre demande de devis",
      html: clientHTML,
    });

    await Promise.all([adminMail, clientMail]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return NextResponse.json(
      { error: "Erreur lors de l'envoi des emails" },
      { status: 500 },
    );
  }
}

// // Verion finale optimisée nodemailer + RESEND (templates simplifiés + envoi parallèle + logs améliorés)
// import { NextRequest, NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// type FormData = {
//   name: string;
//   email: string;
//   phone?: string;
//   service: string;
//   message: string;
// };

// export async function POST(req: NextRequest) {
//   try {
//     const data: FormData = await req.json();

//     if (!data.name || !data.email || !data.service || !data.message) {
//       return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
//     }

//     if (!/^\S+@\S+\.\S+$/.test(data.email)) {
//       return NextResponse.json({ error: "Email invalide" }, { status: 400 });
//     }

//     const adminHTML = `
//       <div style="font-family:Arial;padding:24px;background:#f3f4f6">
//         <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px">
//           <h2 style="color:#2563eb">Nouvelle demande de devis</h2>
//           <p><strong>Nom :</strong> ${data.name}</p>
//           <p><strong>Email :</strong> ${data.email}</p>
//           <p><strong>Téléphone :</strong> ${data.phone || "-"}</p>
//           <p><strong>Service :</strong> ${data.service}</p>
//           <div style="margin-top:16px;padding:16px;background:#f9fafb;border-radius:8px">
//             ${data.message}
//           </div>
//         </div>
//       </div>
//     `;

//     const clientHTML = `
//       <div style="font-family:Arial,sans-serif;padding:24px;background:#f9fafb">
//         <div style="max-width:600px;margin:auto;background:white;border-radius:12px;padding:24px;border:1px solid #e5e7eb">
//           <h2 style="color:#2563eb;margin-bottom:16px">
//             📩 Confirmation de votre demande de devis
//           </h2>
//           <p>Bonjour <strong>${data.name}</strong>,</p>
//           <p>
//             Nous avons bien reçu votre demande concernant :
//             <strong>${data.service}</strong>.
//           </p>
//           <p>Notre équipe vous répondra sous 24h.</p>
//           <p><strong>Votre message :</strong></p>
//           <div style="margin-top:16px;padding:16px;background:#f3f4f6;border-radius:8px">
//             ${data.message}
//           </div>
//           <hr style="margin:20px 0;border:none;border-top:1px solid #e5e7eb"/>
//           <p style="font-size:14px;color:#6b7280">
//             Merci pour votre confiance.<br/>
//             <strong>AMINA Montage de Meubles</strong>
//           </p>
//         </div>
//       </div>
//     `;

//     const adminMail = resend.emails.send({
//       from: `AMINA Montage <${process.env.FROM_EMAIL}>`,
//       to: process.env.ADMIN_EMAIL!,
//       subject: `Nouvelle demande de devis — ${data.service}`,
//       replyTo: data.email,
//       html: adminHTML,
//     });

//     const clientMail = resend.emails.send({
//       from: `AMINA Montage <${process.env.FROM_EMAIL}>`,
//       to: data.email,
//       subject: "Confirmation de votre demande de devis",
//       html: clientHTML,
//     });

//     await Promise.all([adminMail, clientMail]);

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
//   }
// }
