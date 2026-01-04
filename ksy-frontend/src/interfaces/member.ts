export interface MemberFormProps {
  email: string;
  name: string;
  password: string;
  confirmPassword?: string;
}

export interface Member {
  _id: string;
  email: string;
  name: string;
  createdBy: string;
  updatedBy: string;
}
