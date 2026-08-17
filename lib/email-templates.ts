import { siteConfig } from "@/lib/site";
import { formatRs } from "@/lib/utils";

type OrderEmailData = {
  orderId: string;
  dateTime: string;
  fullName: string;
  phone: string;
  email: string;
  location: string;
  productName: string;
  quantity: number;
  pricePerPiece: number;
  subtotal: number;
  deliveryFee: number;
  totalPrice: number;
  brandName?: string;
};

function layoutShell(content: string) {
  return `
  <div style="margin:0;padding:0;background:#f8f3ed;font-family:Arial,Helvetica,sans-serif;color:#1b140f;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8f3ed;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #eadfd2;">
            <tr>
              <td style="background:linear-gradient(135deg,#f59e0b,#fb7185);padding:28px 32px;color:#fff;">
                <div style="font-size:13px;letter-spacing:0.18em;text-transform:uppercase;opacity:0.9;font-weight:700;">${siteConfig.brandName}</div>
                <div style="font-size:30px;line-height:1.1;font-weight:800;margin-top:10px;">DumbellMax order update</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">${content}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </div>`;
}

function card(title: string, rows: Array<[string, string]>, accent = "#f59e0b") {
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:14px;border:1px solid #eadfd2;border-radius:18px;overflow:hidden;">
      <tr>
        <td style="background:#fff8ef;padding:14px 18px;font-weight:700;color:#2b1a11;border-bottom:1px solid #eadfd2;">
          <span style="display:inline-block;width:10px;height:10px;border-radius:999px;background:${accent};margin-right:8px;vertical-align:middle;"></span>${title}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 18px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            ${rows
              .map(
                ([label, value]) => `
                  <tr>
                    <td style="padding:7px 0;color:#7b675a;font-size:14px;width:42%;">${label}</td>
                    <td style="padding:7px 0;color:#1d1510;font-size:14px;font-weight:600;">${value}</td>
                  </tr>`
              )
              .join("")}
          </table>
        </td>
      </tr>
    </table>`;
}

export function buildAdminOrderEmail(data: OrderEmailData) {
  const content = `
    <div style="font-size:18px;line-height:1.6;color:#2a1b12;">
      <strong>New order received</strong> and saved successfully.
    </div>
    <div style="margin-top:8px;color:#7b675a;font-size:14px;">Please call the customer soon to confirm this order.</div>
    <div style="margin-top:16px;display:inline-block;background:#f59e0b;color:#fff;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
      Order ID: ${data.orderId}
    </div>
    ${card("Order summary", [
      ["Date & Time", data.dateTime],
      ["Order Status", "New Order"],
      ["Payment Method", "Cash On Delivery"]
    ])}
    ${card("Customer details", [
      ["Customer Name", data.fullName],
      ["Phone Number", data.phone],
      ["Email Address", data.email],
      ["Exact Location", data.location]
    ])}
    ${card("Product details", [
      ["Product Name", data.productName],
      ["Quantity", `${data.quantity} kg`],
      ["Price Per Piece", formatRs(data.pricePerPiece)],
      ["Subtotal", formatRs(data.subtotal)],
      ["Delivery Fee", formatRs(data.deliveryFee)],
      ["Total Price", formatRs(data.totalPrice)]
    ])}
    <div style="margin-top:18px;padding:18px;border-radius:18px;background:#fff8ef;border:1px solid #eadfd2;color:#533b2d;">
      <strong>Callout:</strong> Please call the customer soon to confirm this order.
    </div>
  `;

  return {
    subject: `New Product Order Received - ${data.orderId}`,
    html: layoutShell(content)
  };
}

export function buildCustomerOrderEmail(data: OrderEmailData) {
  const content = `
    <div style="font-size:26px;line-height:1.2;font-weight:800;color:#2b1a11;">Thank you for your order!</div>
    <div style="margin-top:10px;color:#6e5b4f;font-size:15px;line-height:1.7;">Hi ${data.fullName}, we have received your order successfully. Our sales representative will call you soon to confirm your order.</div>
    <div style="margin-top:16px;display:inline-block;background:#111827;color:#fff;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
      Order ID: ${data.orderId}
    </div>
    ${card("Your order details", [
      ["Product", data.productName],
      ["Quantity", `${data.quantity} kg`],
      ["Price Per Piece", formatRs(data.pricePerPiece)],
      ["Subtotal", formatRs(data.subtotal)],
      ["Delivery Fee", formatRs(data.deliveryFee)],
      ["Total Price", formatRs(data.totalPrice)],
      ["Payment Method", "Cash On Delivery"]
    ], "#fb7185")}
    <div style="margin-top:18px;padding:18px;border-radius:18px;background:#fff8ef;border:1px solid #eadfd2;color:#533b2d;">
      <strong>Support:</strong> ${siteConfig.supportEmail}<br />
      <strong>Reply-to:</strong> ${siteConfig.replyToEmail}
    </div>
    <div style="margin-top:18px;color:#6e5b4f;font-size:14px;line-height:1.7;">Thank you,<br /><strong>${data.brandName || siteConfig.brandName}</strong></div>
  `;

  return {
    subject: `Your Order Has Been Received - ${data.brandName || siteConfig.brandName}`,
    html: layoutShell(content)
  };
}
