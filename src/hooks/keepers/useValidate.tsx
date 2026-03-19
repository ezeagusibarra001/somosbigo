import { useState } from "react";

export const useValidate = (schema: any, state: any) => {
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof schema, string>>
  >({});

  const handleValidation = (data?: typeof state) => {
    const result = schema.safeParse(data);

    if (!result.success) {
      const formattedErrors = result.error.format();
      const newErrors: Partial<Record<keyof typeof schema, string>> = {};

      // Type assertion to handle dynamic keys
      const errorKeys = Object.keys(formattedErrors) as Array<
        keyof typeof formattedErrors
      >;
      errorKeys.forEach((key) => {
        const error = formattedErrors[key];
        if (
          error &&
          "_errors" in error &&
          Array.isArray(error._errors) &&
          error._errors.length > 0
        ) {
          newErrors[key as keyof typeof schema] = error._errors[0];
        }
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  return {
    errors,
    handleValidation,
  };
};
