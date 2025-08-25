// ./config/plugins.js  (usando strapi-provider-email-smtp)
module.exports = ({ env }) => ({
  email: {
    config: {
      provider: 'strapi-provider-email-smtp',
      providerOptions: {
        host: env('SMTP_HOST', 'smtp.hostinger.com'),
        port: env.int('SMTP_PORT', 465),
        secure: true,                 // 465 = SSL/TLS
        username: env('SMTP_USERNAME'),  // 👈 OJO: username
        password: env('SMTP_PASSWORD'),  // 👈 OJO: password
        // Opcionales (útiles en algunos hosting):
        // rejectUnauthorized: true,
        // requireTLS: true,
        // connectionTimeout: 10_000,
      },
      settings: {
        defaultFrom: env('SMTP_DEFAULT_FROM'),
        defaultReplyTo: env('SMTP_DEFAULT_REPLYTO'),
      },
    },
  },
});
