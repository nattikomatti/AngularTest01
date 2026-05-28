export interface PersonRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profile: string | null;
  birthDay: string; //   YYYY-MM-DD
  occupation: string;
  sex: string;
}

export interface PersonSaveResult {
  id: number;
}

export interface PersonListItem {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDay: string;
  occupation: string;
  sex: string;
}
