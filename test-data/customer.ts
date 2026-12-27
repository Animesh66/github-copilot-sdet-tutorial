export type Customer = {
  name: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  password: string;
};

export function newCustomer(changes: Partial<Customer> = {}): Customer {
  return {
    name: 'Priya Sharma',
    email: `priya.${crypto.randomUUID()}@example.com`,
    gender: 'Female',
    dateOfBirth: '1995-08-21',
    password: 'Welcome@123',
    ...changes,
  };
}
