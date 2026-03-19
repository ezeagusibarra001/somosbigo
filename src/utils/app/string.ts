import { countryCodes } from "@/constants/Components";

export const generateUniqueID = () => {
  const timestamp = new Date().getTime().toString(16);
  const randomPart = Math.floor(Math.random() * 0x1000).toString(16);
  const paddedRandomPart = randomPart.padStart(3, "0");
  return `${timestamp}-${paddedRandomPart}`;
};

export const withSOrNot = (qty: number, str: string) => {
  if (qty == 0) return str;
  else return str + "s";
};

export const removeCountryCode = (phoneNumber: string) => {
  for (const country of countryCodes) {
    const regex = new RegExp(`^(${country.code})+`);
    if (regex.test(phoneNumber)) {
      const phone = phoneNumber.replace(regex, "");
      return {
        phone: phone,
        countryCode: country.code,
      };
    }
  }
  return {
    phone: phoneNumber,
    countryCode: "",
  };
};

export const kebabToCamelCase = (str: string) => {
  return str.replace(/-./g, (match) => match[1].toUpperCase());
};

export const formatText = (text: string, maxLength = 20, maxWords = 120) => {
  const formatedText = text
    .split(" ")
    .map((word) => {
      if (word.length > maxLength) {
        const parts = [];
        for (let i = 0; i < word.length; i += maxLength) {
          parts.push(word.slice(i, i + maxLength));
        }
        return parts.join(" ");
      }
      return word;
    })
    .join(" ");

  return formatedText.length > maxWords
    ? formatedText.slice(0, maxWords) + "..."
    : formatedText;
};
