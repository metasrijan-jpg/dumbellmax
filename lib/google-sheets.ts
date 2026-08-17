import { google } from "googleapis";
import { sheetHeaders, siteConfig, statusOptions } from "@/lib/site";
import { formatDateTime } from "@/lib/utils";
import type { OrderRecord } from "@/lib/order";

function requiredEnv(name: string, value?: string) {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function normalizePrivateKey(rawValue: string) {
  let value = rawValue.trim();
  const hasEscapedNewlines = value.includes("\\n");

  // Accept a value copied from a service-account JSON file, including the
  // surrounding quotes and trailing comma that may follow a JSON property.
  value = value.replace(/,\s*$/, "").trim();
  if (value.startsWith("{")) {
    try {
      const parsed = JSON.parse(value) as { private_key?: unknown };
      if (typeof parsed.private_key === "string") {
        value = parsed.private_key;
      }
    } catch {
      // Fall through to the validation below with the original value.
    }
  } else if (value.startsWith('"') && value.endsWith('"')) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === "string") {
        value = parsed;
      }
    } catch {
      // Fall through to the validation below with the original value.
    }
  }

  // If JSON punctuation remains, retain only the PEM block itself.
  const beginMarker = "-----BEGIN PRIVATE KEY-----";
  const endMarker = "-----END PRIVATE KEY-----";
  const beginIndex = value.indexOf(beginMarker);
  const endIndex = value.indexOf(endMarker);
  const hasBeginMarker = beginIndex >= 0;
  const hasEndMarker = endIndex >= 0;
  if (hasBeginMarker && hasEndMarker && endIndex >= beginIndex) {
    value = value.slice(beginIndex, endIndex + endMarker.length);
  }

  value = value.replace(/\\n/g, "\n").replace(/\r/g, "").trim();
  const newlineConversionSucceeded = !hasEscapedNewlines || value.includes("\n");
  console.info("[google-sheets] private key diagnostics", {
    exists: Boolean(rawValue.trim()),
    hasBeginMarker,
    hasEndMarker,
    newlineConversionSucceeded
  });

  if (!hasBeginMarker || !hasEndMarker || !newlineConversionSucceeded) {
    throw new Error("GOOGLE_PRIVATE_KEY must contain a valid PEM private key");
  }
  return value;
}

function getAuth() {
  const clientEmail = requiredEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL", process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL).trim();
  const privateKey = normalizePrivateKey(requiredEnv("GOOGLE_PRIVATE_KEY", process.env.GOOGLE_PRIVATE_KEY));

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
  });
}

export async function appendOrderToSheet(order: OrderRecord) {
  const sheetId = requiredEnv("GOOGLE_SHEET_ID", process.env.GOOGLE_SHEET_ID);
  const tabName = requiredEnv("GOOGLE_SHEET_TAB_NAME", process.env.GOOGLE_SHEET_TAB_NAME);
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  const values = [
    [
      order.orderId,
      order.dateTime || formatDateTime(),
      order.fullName,
      order.phone,
      order.email,
      order.location,
      order.productName,
      order.quantity,
      order.pricePerPiece,
      order.subtotal,
      order.deliveryFee,
      order.totalPrice,
      order.paymentMethod,
      order.orderStatus,
      order.notes || ""
    ]
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${tabName}!A:O`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      majorDimension: "ROWS",
      values
    }
  });
}

export function getExpectedSheetInstructions() {
  return {
    headers: sheetHeaders,
    statusOptions: [...statusOptions],
    brandName: siteConfig.brandName
  };
}
