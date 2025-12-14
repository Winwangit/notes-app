export interface Entry {
  id: number;
  title: string;
  synopsis: string;
  content: string;
  dateCreated: string;
  lastUpdated: string;
  isDeleted?: boolean;
}

export interface User {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar?: string;
  token?: string;
}
