import { z } from "zod";

export const orderSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Phone number is required"),
  email: z.string().email("Please enter a valid email address"),
  location: z.string().min(3, "Location is required"),
  productName: z.string().min(2, "Product name is required"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  notes: z.string().optional().default("")
});

export type OrderInput = z.infer<typeof orderSchema>;

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  pricePerPiece: number;
  subtotal: number;
  deliveryFee: number;
  totalPrice: number;
  paymentMethod: "Cash On Delivery";
  orderStatus: "New Order";
};
