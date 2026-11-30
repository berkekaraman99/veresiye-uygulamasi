export interface ICustomer {
  customer_id: string;
  customer_name: string;
  customer_address: string;
  net_bakiye: number;
  created_at: string;
  updated_at?: string;
  phone_number?: string;
}

export type CreateCustomer = Omit<
  ICustomer,
  "created_at" | "updated_at" | "net_bakiye" | "customer_id"
>;
export type UpdateCustomer = Pick<
  ICustomer,
  "customer_name" | "customer_address" | "phone_number" | "customer_id"
>;
export type Customers = Omit<ICustomer, "updated_at">;
export type DashboardCustomer = Omit<ICustomer, "updated_at">;
export type SearchedCustomer = Pick<ICustomer, "customer_id" | "customer_name">;
