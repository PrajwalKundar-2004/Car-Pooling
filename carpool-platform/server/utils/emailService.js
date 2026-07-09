const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail', // Standardizing on gmail given the env vars in .env
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendTicketConfirmation = async (userEmail, userName, ticketSubject) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Support Ticket Received: ${ticketSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #0b2545;">Hello ${userName},</h2>
          <p>We have received your support request regarding <strong>"${ticketSubject}"</strong>.</p>
          <p>Our admin team will review it and get back to you shortly. You can track the status of this ticket on your Carpool Dashboard.</p>
          <p>Best regards,<br>Carpool Support Team</p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);

    // Also send an alert to the Admin
    const adminAlertOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // sending to the admin themselves
      subject: `[ADMIN ALERT] New Support Ticket: ${ticketSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #d90429;">New Support Ticket Received</h2>
          <p><strong>From:</strong> ${userName} (${userEmail})</p>
          <p><strong>Subject:</strong> ${ticketSubject}</p>
          <p>Please log in to the Admin Dashboard to reply to this user.</p>
        </div>
      `,
    };
    await transporter.sendMail(adminAlertOptions);
  } catch (error) {
    console.error('Error sending ticket confirmation email:', error);
  }
};

const sendTicketReply = async (userEmail, userName, ticketSubject, adminReply) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Update on your Support Ticket: ${ticketSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #0b2545;">Hello ${userName},</h2>
          <p>An admin has replied to your support request regarding <strong>"${ticketSubject}"</strong>.</p>
          <div style="background-color: #f4f6f8; padding: 15px; border-left: 4px solid #133c55; margin: 20px 0;">
            <p style="margin: 0;"><strong>Admin Reply:</strong></p>
            <p style="margin: 10px 0 0 0; white-space: pre-wrap;">${adminReply}</p>
          </div>
          <p>You can view this reply anytime on your Carpool Dashboard.</p>
          <p>Best regards,<br>Carpool Support Team</p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending ticket reply email:', error);
  }
};

module.exports = {
  sendTicketConfirmation,
  sendTicketReply,
};
