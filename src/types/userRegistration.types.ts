export interface AboutUser {
  firstName: string;
  email: string;
  lastName: string;
  photoUrl: string | File;
  sex?: "MALE" | "FEMALE";
  phone: string;
  dni?: string;
  birthday?: Date;
  locations: UserLocation[];
}

export interface UserLocation {
  address: string;
  postalCode: string;
  lat?: string;
  lng?: string;
  id?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  sex: "MALE" | "FEMALE";
  phone: string;
  birthday: Date;
  displayName: string;
  firstName: string;
  lastName: string;
  photoUrl: string;
  wannaBeKeeper: boolean;
  verifiedPhone: boolean;
  status: "offline" | "online";
  lastSeenAt: Date;
  dni: string;
  roles: Role[];
  locations: Location[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
}

export interface Location {
  id: string;
  address: string;
  lat: string;
  lng: string;
  province: string;
  locality: string;
  userID: string;
  functionUnit: null;
  locationDescription: string;
  locationType: string;
  postalCode: string;
  isKeeperLocation: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
}

export interface Role {
  name: string;
}
