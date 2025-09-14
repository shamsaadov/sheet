import { UseFormReturn } from "react-hook-form";

/**
 * Удаляет элемент из списка
 */
export const onremove = (
  form: UseFormReturn<any>,
  fieldName: string,
  index: number,
  options?: Partial<{
    shouldValidate: boolean;
    shouldDirty: boolean;
    shouldTouch: boolean;
  }>
) => {
  const fields = form.getValues(fieldName);
  const listWithoutRemovedItem = fields?.filter((_, i) => i !== index);
  form.setValue(fieldName, listWithoutRemovedItem, options);
};
