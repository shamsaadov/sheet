import { useMemo } from "react";
import { unstable_batchedUpdates } from "react-dom";
import { Chips as AdmiralChip } from "@admiral-ds/react-ui";

import { useGetSheetContext } from "../../../../hooks/sheet";

type Props = {
  /** Подпись значения указанного в фильтре */
  label: string;
  /** Идентификатор фильтра, указанный в поле name у поля */
  filterId: string;
  /** Функция трасформации чистого значения, может использоваться для преобразования дат, чисел в необходимый формат */
  transformValue?: (value: string) => string;
} & React.HTMLAttributes<HTMLDivElement>;

/** Компонент отображения примененных фильтров. Может быть использован внутри Sheet.Filter.Container   */
export const Chip: React.FC<Props> = ({ label, filterId, transformValue }) => {
  const {
    filter: { model, filterUIForm, onChange },
  } = useGetSheetContext();

  const value = model.getValues()[filterId];

  const handleRemove = (removeValue?: any) => {
    const emptyValue = Array.isArray(value)
      ? value.filter((elem) => elem !== removeValue)
      : null;

    unstable_batchedUpdates(() => {
      // @ts-expect-error
      model.setValue(filterId, emptyValue);
      // @ts-expect-error
      filterUIForm.form.setValue(filterId, emptyValue);
      onChange();
    });
  };

  const chipElement = Array.isArray(value) ? (
    <>
      {value.map((elem) => (
        <AdmiralChip
          key={elem}
          appearance="filled"
          dimension="s"
          style={{ maxWidth: 360 }}
          onClose={() => handleRemove(elem)}
          data-test-id={`filter-chip-${filterId}`}
        >
          {label}: {transformValue ? transformValue(elem) : elem}
        </AdmiralChip>
      ))}
    </>
  ) : (
    <AdmiralChip
      appearance="filled"
      dimension="s"
      style={{ maxWidth: 360 }}
      onClose={() => handleRemove()}
      data-test-id={`filter-chip-${filterId}`}
    >
      {label}: {transformValue ? transformValue(value) : value}
    </AdmiralChip>
  );

  return useMemo(() => (value ? chipElement : null), [label, value]);
};
