import { UseFormReturn } from "react-hook-form";

/**
 * Вставляет элемент в определенную позицию в списке
 */
export const oninsert = <ListRow>(
  form: UseFormReturn<any>,
  fieldName: string,
  index: number,
  item: ListRow,
  options?: Partial<{
    shouldValidate: boolean;
    shouldDirty: boolean;
    shouldTouch: boolean;
  }>
) => {
  const fields = form.getValues(fieldName);
  const listWithInsertedItem = [
    ...(fields?.slice(0, index) as Array<ListRow>),
    item,
    ...(fields?.slice(index) as Array<ListRow>),
  ];
  form.setValue(fieldName, listWithInsertedItem, options);
};
