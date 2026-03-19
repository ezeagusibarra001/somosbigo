// .sort((a: Option, b: Option) => a.label.localeCompare(b.label));

export const removeKeysByCondition = <T extends Record<string, any>>(
  obj: T,
  condition = (value: any) => value !== ""
): Partial<T> => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => !condition(value))
  ) as Partial<T>;
};
