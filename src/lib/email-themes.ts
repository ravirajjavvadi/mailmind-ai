export type EmailTheme = {
  id: string;
  name: string;
  description: string;
  render: (content: string, appName: string, authorName?: string) => string;
};

export const EMAIL_THEMES: EmailTheme[] = [
  {
    id: 'beast-dark',
    name: 'Beast Mode Dark',
    description: 'A premium, high-conversion dark theme with gradient accents.',
    render: (content: string, appName: string, authorName: string = 'The Team') => `
      <div style="background-color: #05070a; color: #f8fafc; font-family: 'Inter', Helvetica, Arial, sans-serif; padding: 40px; border-radius: 20px; border: 1px solid #1e293b; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%); border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
            <span style="font-size: 30px;">📧</span>
          </div>
          <h1 style="font-size: 28px; font-weight: 800; background: linear-gradient(to right, #6366f1, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 0;">${appName}</h1>
          <p style="color: #94a3b8; font-size: 14px; margin-top: 5px; text-transform: uppercase; letter-spacing: 2px;">Priority Dispatch</p>
        </div>

        <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); padding: 30px; border-radius: 16px; margin-bottom: 30px;">
          <div style="color: #cbd5e1; line-height: 1.6; font-size: 15px; white-space: pre-wrap;">
            ${content.replace(/\n/g, '<br />')}
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 30px;">
          <a href="#" style="background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%); color: #ffffff; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-weight: 700; display: inline-block; box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);">Access Dashboard</a>
        </div>

        <div style="border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 30px; margin-top: 30px;">
          <div style="margin-top: 20px;">
            <p style="margin: 0; font-weight: 700; color: #ffffff;">${authorName}</p>
            <p style="margin: 0; color: #6366f1; font-size: 12px; font-weight: 600; text-transform: uppercase;">${appName} Team</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'clean-light',
    name: 'Clean Minimalist',
    description: 'A crisp, professional white background perfect for B2B communication.',
    render: (content: string, appName: string, authorName: string = 'The Team') => `
      <div style="background-color: #ffffff; color: #333333; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border-top: 4px solid #2563eb;">
        <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin-bottom: 20px; margin-top: 0;">${appName}</h1>
        
        <div style="color: #4b5563; line-height: 1.6; font-size: 16px; white-space: pre-wrap;">
          ${content.replace(/\n/g, '<br />')}
        </div>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
          <p style="margin: 0; font-weight: 600; color: #111827;">${authorName}</p>
          <p style="margin: 0; color: #6b7280; font-size: 14px;">${appName}</p>
        </div>
      </div>
    `
  },
  {
    id: 'raw-text',
    name: 'Raw Plain Text',
    description: 'No styling wrapper. Just the raw generated text. Best for completely personal emails.',
    render: (content: string) => content
  }
];
