export interface UserFormProps {
  username: string;
  name: string;
  password: string;
  confirmPassword?: string;
}

export interface User {
  _id: string;
  username: string;
  name: string;
  createdBy: string;
  updatedBy: string;
}
