export interface IRegistrationStartResponse {
  user: {
    id: number;
    state: string;
    first_name: string | null;
    last_name: string | null;
    phone: string;
  };
}
