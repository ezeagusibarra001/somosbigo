import {
  ApiPet,
  FormOrder,
  Keeper,
  Opinion,
  PetOrder,
  SelectedDay,
} from "./api.types";

export interface FormOrderWithDays extends FormOrder {
  selectedDays: SelectedDay[];
  petOrder: PetOrder[];
}

export interface DropdownProps {
  options: { label: string; value: string | number }[];
  onChange: (value: string | null) => void;
  placeholder?: string;
  rounded?: "all" | "left" | "right" | "none" | "md";
  value?: string | null | number;
  isSearch?: boolean;
  error?: string;
  label?: string;
}

export interface Option {
  label: string;
  value: string;
}

export interface Dog {
  index?: number;
  age: string | null;
  race: string | null;
  size: string | null;
}

export interface Cat {
  [x: string]: any;
  index?: number;
  age?: string | null;
}

export type Pet = "dog" | "cat";

export interface Component {
  long_name: string;
  short_name: string;
  types: string[];
}

export type LocationObject = {
  address: string;
  location: Location;
  address_components: Component[];
};

export type Location = {
  lat: number;
  lng: number;
};

export type typeFormLocation = "casa" | "departamento" | "both";

export interface FormAlojamiento {
  location: null | LocationObject;
  checkin: string;
  checkout: string;
  type: typeFormLocation;
  isDogAlone: boolean;
  oneClientOnly: boolean;
  noChilds: boolean;
  isFoodFree: boolean;
  range: number[];
  phone: string | null;
  name: string;
  emergencyPhone: string | null;
}

export interface FormGuarderia {
  location: null | LocationObject;
  hourin: string;
  hourout: string;
  type: typeFormLocation;
  isDogAlone: boolean;
  oneClientOnly: boolean;
  noChilds: boolean;
  isFoodFree: boolean;
  range: number[];
  phone: string | null;
  name: string;
  emergencyPhone: string | null;
  selectedDates: string[];
  checkin: string;
  checkout: string;
}

export interface FormVisitasEnCasa {
  location: null | LocationObject;
  checkin: string;
  checkout: string;
  range: number[];
  howMany: string;
  selectedDates: string[];
  phone: string | null;
  name: string;
  emergencyPhone: string | null;
}
export interface FormPaseos {
  location?: null | LocationObject;
  checkin: string;
  checkout: string;
  range: number[];
  phone: string | null;
  name: string;
  emergencyPhone: string | null;
  selectedDates: string[];
}

export interface CompleteFormAlojamiento {
  form: FormAlojamiento;
  dogs: Dog[];
  cats?: Cat[];
}

export interface CompleteFormVisitas {
  form: FormVisitasEnCasa;
  dogs: Dog[];
  cats?: Cat[];
}

export interface CompleteFormPaseos {
  form: FormPaseos;
  dogs: Dog[];
  cats?: Cat[];
}

export interface CompleteFormGuarderia {
  form: FormGuarderia;
  dogs: Dog[];
  cats?: Cat[];
}

export type LocationType =
  | "casa-con-parque"
  | "casa"
  | "departamento"
  | "departamento-con-balcon";

export interface TimeStamp {
  seconds: number;
  nanoseconds: number;
}

export type ServicesNames =
  | "alojamiento"
  | "visitas-en-casa"
  | "guarderia-de-dia"
  | "paseos";

export interface Service {
  key?: ServicesNames;
  primera?: string;
  adicional?: string;
}

export interface Day {
  date: string;
  numberOfPets: number;
}

export interface Paseo {
  id?: string;
  isVisible: boolean;
  createdAt?: TimeStamp;
  updatedAt?: TimeStamp;
  sex?: string;
  location?: LocationObject;
  birthday?: string;
  cp?: string;
  provincia?: string;
  localidad?: string;
  unidadFuncional?: string;
  services?: Service[];
  cantidadMascotas?: string;
  distanciaARecorrer?: string;
  animalType?: string[];
  animalSizes?: string[];

  isDogAlone?: boolean;
  oneClientOnly?: boolean;
  noChilds?: boolean;
  isFoodFree?: boolean;

  image?: string | File | null;
  images?: Array<string | File>;
  locationType?: LocationType;
  name?: string;
  description?: string;
  alojamientoDescription?: string;
  ubicacionDescription?: string;

  dni?: string;
  cbu?: string;
  titular?: string;

  opinions?: Opinion[];

  calendar?: Day[];

  phone?: number;

  likes?: number;
  price?: number;
}

export interface CompleteAlojamiento extends CompleteFormAlojamiento {
  cuidadorSelected: Keeper | null;
}

export interface CompleteVisitas extends CompleteFormVisitas {
  cuidadorSelected: Keeper | null;
}

export interface CompleteGuarderia extends CompleteFormGuarderia {
  cuidadorSelected: Keeper | null;
}

export interface CompletePaseos extends CompleteFormPaseos {
  cuidadorSelected: Keeper | null;
}

export type OptionFilter = "todas" | "buenas" | "malas";

export interface TableData {
  key: string;
  content: React.ReactNode[];
}

export interface Table {
  title?: string;
  description?: string;
  cols: React.ReactNode[];
  data?: TableData[];
  noData?: string;
  callBack?: (key: string) => void;
  filters?: React.ReactNode;
  add?: React.ReactNode;
  hideOnMobile?: boolean;
  loading?: boolean;
}

export type Status = "pending" | "approved" | "declined" | "end" | "cancelled";

export interface UserData {
  displayName?: string;
  photoURL?: string | File | null;
  wannaBeCuidador?: boolean;
  pets?: ApiPet[];
  email?: string;
}

export type FaqTypes = "mi-cuenta" | "servicios" | "reserva" | "pagos";

export interface Post {
  id: number;
  datetime: string;
  date: string;
  location: string;
  href: string;
  title: string;
  description: string;
  author: {
    imageUrl: string;
    href: string;
    name: string;
    role: string;
  };
}

export type Plans = "pet-owner" | "pet-friendly" | "pet-lovers";

export interface Empresa {
  code: string;
  name: string;
  id: string;
  plan: Plans;
}

export interface EmpresaInProgress {
  code?: string;
  name?: string;
  plan?: Plans;
}

export interface DescuentoInProgress {
  code?: string;
  name?: string;
  discount?: number;
}

export interface DiscountObj {
  amount: number;
  code: null | string;
}
