import nodemailer from "nodemailer";

const getIndexPage = (req, res) => {
  res.render("index", {
    link: "index",
  });
};
const getContactPage = (req, res) => {
  res.render("contact", {
    link: "contact",
  });
};
const getAboutPage = (req, res) => {
  res.render("about", {
    link: "about",
  });
};
const getBusinessPage = (req, res) => {
  res.render("businessline", {
    link: "businessline",
  });
};
const getPresidentsMessagePage = (req, res) => {
  res.render("presidents-message", {
    link: "presidents-message",
  });
};
const getEthicsPolicyPage = (req, res) => {
  res.render("ethics-policy", {
    link: "ethics-policy",
  });
};
const getHumanRightsPolicyPage = (req, res) => {
  res.render("human-rights-policy", {
    link: "human-rights-policy",
  });
};
const getHsePolicyPage = (req, res) => {
  res.render("hse-policy", {
    link: "hse-policy",
  });
};
const getQualityPolicyPage = (req, res) => {
  res.render("quality-policy", {
    link: "quality-policy",
  });
};
const getQualityManagementApproachPage = (req, res) => {
  res.render("quality-management-approach", {
    link: "quality-management-approach",
  });
};
const getEngineeringPage = (req, res) => {
  res.render("engineering", {
    link: "engineering",
  });
};
const getProjectPage = (req, res) => {
  res.render("project", {
    link: "project",
  });
};
const getMechanicalPage = (req, res) => {
  res.render("mechanical", {
    link: "mechanical",
  });
};
const getProcessPage = (req, res) => {
  res.render("process", {
    link: "process",
  });
};


// Basit HTML escape (XSS'e karşı)
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export const sendMail = async (req, res) => {
  try {
    const firstName = esc(req.body.firstName);
    const lastName  = esc(req.body.lastName);
    const phone     = esc(req.body.phone);
    const email     = esc(req.body.email);
    const message   = esc(req.body.message);

    const htmlTemplate = `
    <!doctype html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <title>Contact Form</title>
        <style>
          img{border:none;-ms-interpolation-mode:bicubic;max-width:100%}
          body{background-color:#f6f6f6;font-family:sans-serif;-webkit-font-smoothing:antialiased;font-size:14px;line-height:1.4;margin:0;padding:0;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%}
          table{border-collapse:separate;mso-table-lspace:0pt;mso-table-rspace:0pt;width:100%}
          table td{font-family:sans-serif;font-size:14px;vertical-align:top}
          .body{background-color:#f6f6f6;width:100%}
          .container{display:block;margin:0 auto !important;max-width:580px;padding:10px;width:580px}
          .content{box-sizing:border-box;display:block;margin:0 auto;max-width:580px;padding:10px}
          .main{background:#ffffff;border-radius:3px;width:100%}
          .wrapper{box-sizing:border-box;padding:20px}
          .label{color:#555;font-weight:bold}
        </style>
      </head>
      <body>
        <table role="presentation" class="body">
          <tr>
            <td>&nbsp;</td>
            <td class="container">
              <div class="content">
                <table role="presentation" class="main">
                  <tr>
                    <td class="wrapper">
                      <table role="presentation">
                        <tr>
                          <td>
                            <p><span class="label">First Name:</span> ${firstName}</p>
                            <p><span class="label">Last Name:</span> ${lastName}</p>
                            <p><span class="label">Phone:</span> ${phone}</p>
                            <p><span class="label">Email:</span> ${email}</p>
                            <p><span class="label">Message:</span><br/>${message.replace(/\n/g,"<br/>")}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
            <td>&nbsp;</td>
          </tr>
        </table>
      </body>
    </html>`;

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,                 // 587 kullanacaksan secure:false
      secure: true,              // 465 için true
      auth: {
        user: "info@boy-er.com", // Workspace hesabın
        pass: process.env.NODE_PASS, // App Password (önerilen) ya da hesap şifresi
      },
      // timeout'lar (opsiyonel ama faydalı)
      connectionTimeout: 15_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

    // Opsiyonel: bağlantıyı ve auth'u test et
    // await transporter.verify();

    await transporter.sendMail({
      from: 'info@boy-er.com',                     // Gönderen KİMLİĞİNLE aynı olmalı
      to: 'info@boy-er.com',                       // Kendine düşürüyorsun; istersen başka hedef
      replyTo: email || 'info@boy-er.com',         // Cevaplar ziyaretçiye gitsin
      subject: `MAIL FROM ${firstName} ${lastName} (${email || "no-email"})`,
      html: htmlTemplate,
      text:
`First Name: ${firstName}
Last Name: ${lastName}
Phone: ${phone}
Email: ${email}
Message:
${message}`,
    });

    res.status(200).json({ succeeded: true });
  } catch (error) {
    console.error("Mail error:", error);
    res.status(500).json({
      succeeded: false,
      error: error?.message || String(error),
    });
  }
};

export {
  getIndexPage,
  getContactPage,
  getAboutPage,
  getBusinessPage,
  getEngineeringPage,
  getProjectPage,
  getMechanicalPage,
  getProcessPage,
  getPresidentsMessagePage,
  getEthicsPolicyPage,
  getHumanRightsPolicyPage,
  getHsePolicyPage,
  getQualityPolicyPage,
  getQualityManagementApproachPage,
};
