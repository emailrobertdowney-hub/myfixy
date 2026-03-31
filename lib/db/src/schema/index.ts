import { adminsTable } from "./admins";
import { servicesTable } from "./services";
import { productsTable } from "./products";
import { bookingsTable } from "./bookings";
import { messagesTable } from "./messages";
import { analyticsEventsTable } from "./analytics";
import { systemLogsTable } from "./logs";
import { conversations } from "./conversations";
import { aiMessages } from "./ai-messages";

export * from "./admins";
export * from "./services";
export * from "./products";
export * from "./bookings";
export * from "./messages";
export * from "./analytics";
export * from "./logs";
export * from "./conversations";
export * from "./ai-messages";

// Export tables for drizzle-kit
export {
  adminsTable,
  servicesTable,
  productsTable,
  bookingsTable,
  messagesTable,
  analyticsEventsTable,
  systemLogsTable,
  conversations,
  aiMessages,
};
