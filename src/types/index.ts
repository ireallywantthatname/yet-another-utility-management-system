import * as z from "zod";

export const RoleEnum = z.enum(["ADMIN", "READER", "CASHIER", "MANAGER"]);
export const StatusEnum = z.enum(["ACTIVE", "INACTIVE", "DISCONNECTED"]);
export const CustomerTypeEnum = z.enum([
  "DOMESTIC",
  "BUSINESS",
  "GOVERNMENT",
  "RELIGIOUS",
]);
export const MeterTypeEnum = z.enum(["MAIN", "SUB"]);
export const PaymentMethodEnum = z.enum(["CASH", "CARD", "ONLINE"]);

const baseFields = {
  ID: z.number().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  DeletedAt: z.string().optional().nullable(),
};

// User Schema
export const UserSchema = z.object({
  ...baseFields,
  username: z
    .string()
    .min(2, "Username must be at least 2 characters.")
    .max(24, "Username must be at most 24 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  full_name: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(24, "Full name must be at most 24 characters."),
  role: RoleEnum,
  email: z.email("Please enter a valid email address."),
  status: StatusEnum,
});
export type User = z.infer<typeof UserSchema>;

// UtilityType Schema
export const UtilityTypeSchema = z.object({
  ...baseFields,
  code: z.string().min(1, "Code is required."),
  name: z.string().min(1, "Name is required."),
  unit_of_measure: z.string().min(1, "Unit of measure is required."),
  description: z.string().optional(),
});
export type UtilityType = z.infer<typeof UtilityTypeSchema>;

// Customer Schema
export const CustomerSchema = z.object({
  ...baseFields,
  customer_type: CustomerTypeEnum,
  name: z.string().min(1, "Name is required."),
  identification: z.string().min(1, "Identification is required."),
  phone: z.string().min(1, "Phone is required."),
  email: z.string().email("Please enter a valid email address."),
  address: z.string().min(1, "Address is required."),
  city: z.string().min(1, "City is required."),
  province: z.string().min(1, "Province is required."),
  postal_code: z.string().min(1, "Postal code is required."),
  status: StatusEnum,
});
export type Customer = z.infer<typeof CustomerSchema>;

// ServiceConnection Schema
export const ServiceConnectionSchema = z.object({
  ...baseFields,
  connection_number: z.string().min(1, "Connection number is required."),
  supply_address: z.string().min(1, "Supply address is required."),
  city: z.string().min(1, "City is required."),
  province: z.string().min(1, "Province is required."),
  postal_code: z.string().min(1, "Postal code is required."),
  status: StatusEnum,
  start_date: z.string().min(1, "Start date is required."),
  end_date: z.string().optional(),
  utility_type_id: z.number().min(1, "Utility type is required."),
  customer_id: z.number().min(1, "Customer is required."),
});
export type ServiceConnection = z.infer<typeof ServiceConnectionSchema>;

// Meter Schema
export const MeterSchema = z.object({
  ...baseFields,
  meter_number: z.string().min(1, "Meter number is required."),
  meter_type: MeterTypeEnum,
  installation_date: z.string().min(1, "Installation date is required."),
  status: StatusEnum,
  service_connection_id: z.number().min(1, "Service connection is required."),
});
export type Meter = z.infer<typeof MeterSchema>;

// TariffPlan Schema
export const TariffPlanSchema = z.object({
  ...baseFields,
  name: z.string().min(1, "Name is required."),
  customer_type: CustomerTypeEnum,
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_to: z.string().min(1, "Effective to date is required."),
  status: StatusEnum,
  fixed_monthly_charge: z
    .number()
    .min(0, "Fixed monthly charge must be positive."),
  utility_type_id: z.number().min(1, "Utility type is required."),
});
export type TariffPlan = z.infer<typeof TariffPlanSchema>;

// TariffSlab Schema
export const TariffSlabSchema = z.object({
  ...baseFields,
  range_start: z.number().min(0, "Range start must be positive."),
  range_end: z.number().min(0, "Range end must be positive."),
  rate_per_unit: z.number().min(0, "Rate per unit must be positive."),
  currency: z.string().min(1, "Currency is required."),
  tariff_plan_id: z.number().min(1, "Tariff plan is required."),
  utility_type_id: z.number().min(1, "Utility type is required."),
});
export type TariffSlab = z.infer<typeof TariffSlabSchema>;

// Subsidy Schema
export const SubsidySchema = z.object({
  ...baseFields,
  name: z.string().min(1, "Name is required."),
  description: z.string().min(1, "Description is required."),
  discount_precent: z
    .number()
    .min(0)
    .max(100, "Discount must be between 0 and 100."),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_to: z.string().min(1, "Effective to date is required."),
  status: StatusEnum,
  utility_type_id: z.number().min(1, "Utility type is required."),
});
export type Subsidy = z.infer<typeof SubsidySchema>;

// CustomerTariff Schema
export const CustomerTariffSchema = z.object({
  ...baseFields,
  assigned_from: z.string().min(1, "Assigned from date is required."),
  assigned_to: z.string().min(1, "Assigned to date is required."),
  service_connection_id: z.number().min(1, "Service connection is required."),
  tariff_plan_id: z.number().min(1, "Tariff plan is required."),
  subsidy_id: z.number().min(1, "Subsidy is required."),
});
export type CustomerTariff = z.infer<typeof CustomerTariffSchema>;

// MeterReading Schema
export const MeterReadingSchema = z.object({
  ...baseFields,
  reading_date: z.string().optional(),
  current_reading: z.number().min(0, "Current reading must be positive."),
  previous_reading: z.number().min(0, "Previous reading must be positive."),
  consumption: z.number().min(0, "Consumption must be positive."),
  reading_period: z.string().min(1, "Reading period is required."),
  status: StatusEnum,
  remarks: z.string().optional(),
  meter_id: z.number().min(1, "Meter is required."),
  recorded_by: z.number().min(1, "Recorded by is required."),
});
export type MeterReading = z.infer<typeof MeterReadingSchema>;

// Bill Schema
export const BillSchema = z.object({
  ...baseFields,
  bill_number: z.string().min(1, "Bill number is required."),
  billing_period: z.string().min(1, "Billing period is required."),
  billing_date: z.string().min(1, "Billing date is required."),
  due_date: z.string().min(1, "Due date is required."),
  total_consumption: z.number().min(0, "Total consumption must be positive."),
  total_amount: z.number().min(0, "Total amount must be positive."),
  tax_amount: z.number().min(0, "Tax amount must be positive."),
  subsidy_amount: z.number().min(0, "Subsidy amount must be positive."),
  net_amount: z.number().min(0, "Net amount must be positive."),
  amount_paid: z.number().min(0, "Amount paid must be positive."),
  outstanding_amount: z.number().min(0, "Outstanding amount must be positive."),
  status: StatusEnum,
  service_connection_id: z.number().min(1, "Service connection is required."),
  generated_by: z.number().min(1, "Generated by is required."),
});
export type Bill = z.infer<typeof BillSchema>;

// BillItem Schema
export const BillItemSchema = z.object({
  ...baseFields,
  consumption_units: z.number().min(0, "Consumption units must be positive."),
  rate_per_unit: z.number().min(0, "Rate per unit must be positive."),
  amount: z.number().min(0, "Amount must be positive."),
  description: z.string().min(1, "Description is required."),
  bill_id: z.number().min(1, "Bill is required."),
  meter_reading_id: z.number().min(1, "Meter reading is required."),
  tariff_slab_id: z.number().min(1, "Tariff slab is required."),
});
export type BillItem = z.infer<typeof BillItemSchema>;

// Payment Schema
export const PaymentSchema = z.object({
  ...baseFields,
  payment_date: z.string().min(1, "Payment date is required."),
  amount: z.number().min(0, "Amount must be positive."),
  payment_method: PaymentMethodEnum,
  reference_number: z.string().min(1, "Reference number is required."),
  bill_id: z.number().min(1, "Bill is required."),
  recieved_by: z.number().min(1, "Received by is required."),
});
export type Payment = z.infer<typeof PaymentSchema>;

// Complaint Enums
export const ComplaintStatusEnum = z.enum([
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
]);
export const ComplaintPriorityEnum = z.enum([
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
]);
export const ComplaintCategoryEnum = z.enum([
  "BILLING",
  "METER",
  "SERVICE",
  "OUTAGE",
  "QUALITY",
  "CONNECTION",
  "OTHER",
]);

// Complaint Schema
export const ComplaintSchema = z.object({
  ...baseFields,
  complaint_number: z.string().optional(),
  subject: z.string().min(1, "Subject is required."),
  description: z.string().min(1, "Description is required."),
  category: ComplaintCategoryEnum,
  priority: ComplaintPriorityEnum,
  status: ComplaintStatusEnum.optional(),
  resolution: z.string().optional(),
  resolved_at: z.string().optional().nullable(),
  customer_id: z.number().min(1, "Customer is required."),
  service_connection_id: z.number().optional().nullable(),
  assigned_to: z.number().optional().nullable(),
});
export type Complaint = z.infer<typeof ComplaintSchema>;
