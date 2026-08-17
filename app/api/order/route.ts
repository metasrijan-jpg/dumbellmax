import { NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/google-sheets";
import { buildAdminOrderEmail, buildCustomerOrderEmail } from "@/lib/email-templates";
import { sendEmail } from "@/lib/mailer";
import { orderSchema, type OrderRecord } from "@/lib/order";
import { calculatePricing } from "@/lib/pricing";
import { formatDateTime, formatOrderId } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

function corsHeaders() {
  const allowedOrigin = process.env.FRONTEND_URL || process.env.NEXT_PUBLIC_SITE_URL || "*";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid order details."
        },
        { status: 400, headers: corsHeaders() }
      );
    }

    const orderId = formatOrderId();
    const dateTime = formatDateTime();
    const pricing = calculatePricing(parsed.data.quantity, parsed.data.location);

    const order: OrderRecord = {
      ...parsed.data,
      orderId,
      dateTime,
      pricePerPiece: pricing.unitPrice,
      subtotal: pricing.subtotal,
      deliveryFee: pricing.deliveryFee,
      totalPrice: pricing.total,
      paymentMethod: "Cash On Delivery",
      orderStatus: "New Order"
    };

    await appendOrderToSheet(order);

    const adminMail = buildAdminOrderEmail({
      orderId,
      dateTime,
      fullName: order.fullName,
      phone: order.phone,
      email: order.email,
      location: order.location,
      productName: order.productName,
      quantity: order.quantity,
      pricePerPiece: order.pricePerPiece,
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      totalPrice: order.totalPrice
    });

    const customerMail = buildCustomerOrderEmail({
      orderId,
      dateTime,
      fullName: order.fullName,
      phone: order.phone,
      email: order.email,
      location: order.location,
      productName: order.productName,
      quantity: order.quantity,
      pricePerPiece: order.pricePerPiece,
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      totalPrice: order.totalPrice,
      brandName: siteConfig.brandName
    });

    // Google Sheets is the source of truth. Start both notifications after
    // the save, but do not make checkout wait for SMTP or retry the order.
    const notificationJobs = [
      {
        name: "admin notification",
        send: () =>
          sendEmail({
            to: siteConfig.supportEmail,
            subject: adminMail.subject,
            html: adminMail.html
          })
      },
      {
        name: "customer confirmation",
        send: () =>
          sendEmail({
            to: order.email,
            subject: customerMail.subject,
            html: customerMail.html
          })
      }
    ];

    void Promise.allSettled(notificationJobs.map(({ send }) => Promise.resolve().then(send))).then((results) => {
      results.forEach((result, index) => {
        const name = notificationJobs[index].name;
        if (result.status === "rejected") {
          console.error(`Order ${order.orderId} saved, but ${name} email failed:`, result.reason);
        } else {
          console.info(`Order ${order.orderId} ${name} email sent.`);
        }
      });
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order submitted successfully. Email notifications are being processed.",
        order: {
          orderId,
          productName: order.productName,
          quantity: order.quantity,
          totalPrice: order.totalPrice
        },
        emailPending: true
      },
      { status: 200, headers: corsHeaders() }
    );
  } catch (error) {
    console.error("Order submission failed:", error);

    const message = error instanceof Error ? error.message : "Order submission failed.";

    return NextResponse.json(
      {
        success: false,
        message,
        hint:
          "If this is the first setup, make sure GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS are configured."
      },
      { status: 500, headers: corsHeaders() }
    );
  }
}
