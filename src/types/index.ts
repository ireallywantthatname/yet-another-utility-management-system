enum Role {
  ADMIN = "ADMIN",
  READER = "READER",
  CASHIER = "CASHIER",
  MANAGER = "MANAGER",
}

enum Status {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DISCONNECTED = "DISCONNECTED",
}

export interface User {
  ID: string;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: string | null;
  username: string;
  password: string;
  full_name: string;
  role: Role;
  email: string;
  status: Status;
}
