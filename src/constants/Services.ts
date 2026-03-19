export const SERVICES = {
  alojamiento: "8d449435-ab5d-470d-bcd0-b9b9bde9418f",
  "guarderia-de-dia": "efa184fa-cb98-4009-8ada-83c678224ffd",
  paseos: "803083d9-d5b8-4479-999f-18b608d78db4",
  "visitas-en-casa": "1402682d-73d8-4c88-af7b-e15903c0679b",
};

export const SERVICES_ID = {
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": "alojamiento",
  "efa184fa-cb98-4009-8ada-83c678224ffd": "guarderia-de-dia",
  "803083d9-d5b8-4479-999f-18b608d78db4": "paseos",
  "1402682d-73d8-4c88-af7b-e15903c0679b": "visitas-en-casa",
};

export const PET_SIZE = {
  Pequeño: "7ca22ec2-6265-49fc-905e-615a4eab124e",
  Mediano: "f9ae6e0a-d36d-4db5-9b89-4c3cd0f81879",
  Grande: "80dd3815-f908-43a8-b6a4-32f5cd6f25cc",
  "Muy grande": "e0c4abff-11c3-448e-a24a-1da075af927d",
};

export const PET_SIZE_ID = {
  "7ca22ec2-6265-49fc-905e-615a4eab124e": "Pequeño",
  "f9ae6e0a-d36d-4db5-9b89-4c3cd0f81879": "Mediano",
  "80dd3815-f908-43a8-b6a4-32f5cd6f25cc": "Grande",
  "e0c4abff-11c3-448e-a24a-1da075af927d": "Muy grande",
};

export const PET_TYPE = {
  dog: "4c0abcd1-d549-4748-ab65-f8399b79c871",
  cat: "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf",
};

export const PET_TYPE_ID = {
  "4c0abcd1-d549-4748-ab65-f8399b79c871": "perro",
  "0607f6f8-3d1c-4842-afd8-ea199b6f1dcf": "gato",
};

export const SERVICES_TIMES_MAP = {
  //ALOJAMIENTO
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": {
    days: [0, 1, 2, 3, 4, 5, 6],
    timeType: "in-out",
  },
  // VISITAS EN CASA
  "1402682d-73d8-4c88-af7b-e15903c0679b": {
    days: [0, 1, 2, 3, 4, 5, 6],
    timeType: "from-to",
  },
  // GUARDERIA DE DIA
  "efa184fa-cb98-4009-8ada-83c678224ffd": {
    days: [0, 1, 2, 3, 4, 5, 6],
    timeType: "from-to",
  },
  //PASEOS
  "803083d9-d5b8-4479-999f-18b608d78db4": {
    days: [0, 1, 2, 3, 4, 5, 6],
    timeType: "from-to",
  },
};

export const buttonPlusClass = {
  "8d449435-ab5d-470d-bcd0-b9b9bde9418f": "hidden",
  "efa184fa-cb98-4009-8ada-83c678224ffd": "",
  "803083d9-d5b8-4479-999f-18b608d78db4": "",
  "1402682d-73d8-4c88-af7b-e15903c0679b": "",
};

export const fullDays = [
  {
    day: 0,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 1,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 2,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 3,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 4,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 5,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
  {
    day: 6,
    time: [
      ["", ""],
      ["", ""],
    ],
  },
];
