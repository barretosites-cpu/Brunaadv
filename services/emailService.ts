export const sendEmail = async (subject: string, data: Record<string, string>) => {
  const EMAIL_TARGET = "barretosites@gmail.com";
  
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${EMAIL_TARGET}`, {
      method: "POST",
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `[Site Bruna Advocacia] ${subject}`,
        _template: 'table', // Formats data nicely in a table
        _captcha: 'false',  // Disable captcha for cleaner UX
        ...data
      })
    });

    return response.ok;
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    // Return true to avoid blocking the UI flow if the email service fails (Admin Panel is backup)
    return false; 
  }
};