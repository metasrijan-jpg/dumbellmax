# DumbellMax Funnel

A complete Cash On Delivery sales funnel built with Next.js and Tailwind CSS.

## Routes

- `/` Product landing page
- `/checkout` Checkout page
- `/thank-you` Thank you page
- `/api/order` Order submission API

## What this project does

When a customer submits an order:

1. The order is validated on the server.
2. A unique Order ID is generated.
3. The order is appended to Google Sheets.
4. A Gmail/SMTP notification is sent to the business inbox.
5. A customer confirmation email is sent.
6. The customer is redirected to the Thank You page.

## Tech stack

- Next.js App Router
- Tailwind CSS
- Zod validation
- Google Sheets API
- Nodemailer SMTP delivery

## Environment variables

Create a `.env` file from `.env.example` and fill in:

- `NEXT_PUBLIC_SITE_URL`
- `BUSINESS_EMAIL`
- `EMAIL_FROM`
- `BRAND_NAME`
- `GOOGLE_SHEET_ID`
- `GOOGLE_SHEET_TAB_NAME`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `EMAIL_SERVICE_API_KEY`
- `FRONTEND_URL`

## Google Spreadsheet setup

1. Create a Google Sheet.
2. Rename the tab to the value you plan to use in `GOOGLE_SHEET_TAB_NAME` like `Sheet 1`.
3. Add these headers in row 1:

   - Order ID
   - Date & Time
   - Customer Name
   - Phone Number
   - Email Address
   - Exact Location
   - Product Name
   - Quantity
   - Price Per Piece
   - Subtotal
   - Delivery Fee
   - Total Price
   - Payment Method
   - Order Status
   - Notes

4. Add a filter to the header row.
5. For the `Order Status` column, add dropdown values:

   - New Order
   - Order Confirmed
   - Order Ongoing
   - Delivered
   - Cancelled

6. Share the sheet with `GOOGLE_SERVICE_ACCOUNT_EMAIL` as an Editor.
7. Copy the sheet ID from the Google Sheets URL and place it in `GOOGLE_SHEET_ID`.

## Google credentials

Use a service account with Sheets API access and paste the private key into:

- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`

If your private key contains line breaks, keep them escaped in `.env` as:

```env
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## Email setup

This project uses Nodemailer with SMTP.

Recommended Gmail setup:

1. Use Gmail App Passwords.
2. Set `SMTP_HOST=smtp.gmail.com`
3. Set `SMTP_PORT=465`
4. Set `SMTP_USER` to your Gmail address
5. Set `SMTP_PASS` to the Gmail App Password
6. Set `EMAIL_FROM` to the sender address users should see
7. Set `BUSINESS_EMAIL` to the inbox that should receive order notifications

## Testing order submission

1. Fill in all checkout fields.
2. Submit the form.
3. Confirm the row appears in Google Sheets.
4. Confirm both emails are received.
5. Confirm the Thank You page loads with the order details in the URL.

## Deploying on Vercel

1. Push the project to GitHub.
2. Import the repo into Vercel.
3. Add all environment variables in the Vercel project settings.
4. Deploy.
5. Make sure your Google Sheet is shared with the service account email.

## Notes

- The product reels section is intentionally not included because no reel links were provided.
- The product images should be placed in `public/products/`.
- The logo is included as `public/logo.svg`.
