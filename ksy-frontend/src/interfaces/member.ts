export interface MemberFormProps {
  email: string;
  name: string;
  password: string;
  confirmPassword?: string;
  placeOfBirth?: string;
  dateOfBirth?: string;
  address?: string;
  phoneNumber?: string;
  joinDate: string;
  memberStatus: MemberStatus;
  positions: string[];
  areas: string[];
}

export interface MemberFormPayload {
  name: string;
  email: string;
  password?: string;
  placeOfBirth?: string;
  dateOfBirth?: string;
  address?: string;
  phoneNumber?: string;
  joinDate: string;
  memberStatus: MemberStatus;
  positions: string[];
  areas: string[];
}

export interface Member {
  _id: string;
  email: string;
  name: string;
  createdBy: string;
  updatedBy: string;
}

export type MemberStatus = "inaugurated" | "notInaugurated";
