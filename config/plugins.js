module.exports = ({ env }) => ({
  email: {
    config: {
      provider: 'strapi-provider-email-smtp', // 👈 usar este nombre
      providerOptions: {
        host: env('SMTP_HOST', 'smtp.hostinger.com'),
        port: env.int('SMTP_PORT', 465),
        secure: true,
        auth: {
          user: env('SMTP_USERNAME'),
          pass: env('SMTP_PASSWORD'),
        },
      },
      settings: {
        defaultFrom: env('SMTP_DEFAULT_FROM', 'support@stylehub.synovasystems.com'),
        defaultReplyTo: env('SMTP_DEFAULT_REPLYTO', 'support@stylehub.synovasystems.com'),
      },
    },
  },
});
