import { UseFormReturn } from "react-hook-form";

/**
 * Вставляет элемент в конец списка
 */
export const onappend = <ListRow>(
  form: UseFormReturn<any>,
  fieldName: string,
  item: ListRow,
  options?: Partial<{
    shouldValidate: boolean;
    shouldDirty: boolean;
    shouldTouch: boolean;
  }>
) => {
  const fields = form.getValues(fieldName);
  const listWithAppendedItem = [...(fields as Array<ListRow>), item];
  form.setValue(fieldName, listWithAppendedItem, options);
};
