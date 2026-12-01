export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export function orderConfirmationEmail(
  orderId: string,
  customerName: string,
  total: string
): EmailTemplate {
  return {
    subject: `Order Confirmation - ${orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #c8a97e;">Thank you for your order!</h1>
        <p>Hi ${customerName},</p>
        <p>Your order <strong>${orderId}</strong> has been confirmed.</p>
        <p><strong>Total:</strong> ${total}</p>
        <p>We'll send you another email when your order ships.</p>
        <p>Best regards,<br/>G1ASS Store Team</p>
      </div>
    `,
    text: `Thank you for your order!\n\nHi ${customerName},\n\nYour order ${orderId} has been confirmed.\nTotal: ${total}\n\nWe'll send you another email when your order ships.\n\nBest regards,\nG1ASS Store Team`,
  };
}

export function orderShippedEmail(
  orderId: string,
  customerName: string,
  trackingNumber?: string
): EmailTemplate {
  return {
    subject: `Your Order Has Shipped - ${orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #c8a97e;">Your order is on its way!</h1>
        <p>Hi ${customerName},</p>
        <p>Great news! Your order <strong>${orderId}</strong> has been shipped.</p>
        ${trackingNumber ? `<p><strong>Tracking Number:</strong> ${trackingNumber}</p>` : ""}
        <p>You can track your shipment in your account.</p>
        <p>Best regards,<br/>G1ASS Store Team</p>
      </div>
    `,
    text: `Your order is on its way!\n\nHi ${customerName},\n\nGreat news! Your order ${orderId} has been shipped.\n${trackingNumber ? `Tracking Number: ${trackingNumber}\n` : ""}\nYou can track your shipment in your account.\n\nBest regards,\nG1ASS Store Team`,
  };
}

export function orderDeliveredEmail(
  orderId: string,
  customerName: string
): EmailTemplate {
  return {
    subject: `Your Order Has Been Delivered - ${orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #c8a97e;">Your order has been delivered!</h1>
        <p>Hi ${customerName},</p>
        <p>Your order <strong>${orderId}</strong> has been successfully delivered.</p>
        <p>We hope you love your purchase! If you have any questions, please don't hesitate to contact us.</p>
        <p>Best regards,<br/>G1ASS Store Team</p>
      </div>
    `,
    text: `Your order has been delivered!\n\nHi ${customerName},\n\nYour order ${orderId} has been successfully delivered.\n\nWe hope you love your purchase! If you have any questions, please don't hesitate to contact us.\n\nBest regards,\nG1ASS Store Team`,
  };
}

export async function sendEmail(
  to: string,
  template: EmailTemplate
): Promise<boolean> {
  // TODO: Integrate with email service (SendGrid, Resend, etc.)
  // const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
  //   method: "POST",
  //   headers: {
  //     "Authorization": `Bearer ${process.env.SENDGRID_API_KEY}`,
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({
  //     personalizations: [{ to: [{ email: to }] }],
  //     from: { email: "noreply@g1ass.store" },
  //     subject: template.subject,
  //     content: [
  //       { type: "text/plain", value: template.text },
  //       { type: "text/html", value: template.html },
  //     ],
  //   }),
  // });

  console.log(`[Email] Sending to ${to}: ${template.subject}`);
  return true;
}
