export interface IReceipt {
  receipt_id: string;
  customer_id: string;
  customer_name: string;
  created_at: string;
  updated_at?: string;
  price: string;
  description: string;
  receipt_type: number;
}

export type CreateReceipt = Omit<
  IReceipt,
  "receipt_id" | "created_at" | "updated_at" | "customer_name"
>;
export type UpdateReceipt = Pick<
  IReceipt,
  "receipt_id" | "customer_id" | "description" | "price" | "receipt_type"
>;
export type CustomerReceipt = Omit<IReceipt, "customer_id" | "customer_name">;
export type DashboardReceipt = Omit<
  IReceipt,
  "customer_id" | "updated_at" | "description"
>;
