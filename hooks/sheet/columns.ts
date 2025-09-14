import { useState, useEffect, useMemo } from "react";

import { storage } from "../../utils/configurationStorage";

import { TIMESTAMP_TYPES, TimestampReturnType } from "./timestamp";
import { SortReturnType } from "./sorting";

export type ColumnType = {
  /** Идентификатор колонки */
  id: string;
  /** Наименование колонки */
  name: string;
  /** Видимость колонки */
  visible: boolean;
  /** Может ли быть применена сортировка по колонке */
  sortable: boolean;
  /** Ширина колонки в % или px */
  width?: string;
  /** Ключ по которому будет взято значение из коллекции hints */
  hintKey?: string;
  /** Ключ для добавления обязательности колонки*/
  required?: boolean;
};

export type ColumnsReturnType = {
  list: Readonly<ColumnType[]>;
  onChangeVisibility: (id: ColumnType["id"], isVisible: boolean) => void;
  idsOfVisibleColumns: Array<ColumnType["id"]>;
  name?: string;
  onChangeWidth: (id: ColumnType["id"], width: string | `${number}%`) => void;
};

/** Функция для расчета ширин колонок */
function calculateColumnsWidth(
  columns: ReadonlyArray<ColumnType>
): ColumnType[] {
  const visibleColumns = columns.filter((column) => column.visible);

  const summaryWidthAllVisibleColumns = visibleColumns.reduce((acc, column) => {
    acc += parseInt(column.width);
    return acc;
  }, 0);

  if (summaryWidthAllVisibleColumns >= 97) {
    return columns as ColumnType[];
  }

  // Устанавливаем равные ширины
  const equalWidth = (97 / visibleColumns.length).toFixed(2) + "%";

  const updatedColumns = columns.map((column) => {
    if (column.visible) {
      return { ...column, width: equalWidth };
    }
    return column;
  });

  return updatedColumns as ColumnType[];
}

const getDefaultColumnConfig = (
  columns: Readonly<Array<ColumnType>>,
  name?: string
): ColumnType[] => {
  if (!name) return calculateColumnsWidth(columns);

  const savedColumns = storage.get<ColumnType[]>(`${name}_columns`);
  if (!savedColumns) return calculateColumnsWidth(columns);
  if (savedColumns.length !== columns.length) {
    return calculateColumnsWidth(columns);
  }
  for (let i = 0; i < columns.length; i++) {
    if (columns[i].id !== savedColumns[i].id) {
      return calculateColumnsWidth(columns);
    }
  }
  return savedColumns;
};
/**
 *  Хук для управления колонками в таблице
 *
 * @example
 * const columns = [
 *   { id: 'name',  name: 'Имя пользователя', visible: true, sortable: false, width: '150px' }
 * ]
 * const defaultSort = { column: 'name', direction: SORT_DIRECTIONS.DESC };
 *
 * const timestamp = useTimestamp();
 * const sort = useSorting(timestamp, defaultSort);
 * const { columns, onChangeVisibility, idsOfVisibleColumns } = useColumnSettings(timestamp, columns, sort);
 *
 * return columns.map(column = (
 *    <Column
 *      title={column.name}
 *      visible={column.visible}
 *      width={column.width}
 *    />
 * ))
 */
export const useColumnsSettings = (
  timestamp: TimestampReturnType,
  sort: SortReturnType<ColumnType["name"]>,
  defaultColumns: Readonly<Array<ColumnType>>,
  name?: string
): ColumnsReturnType => {
  const [columns, setColumns] = useState<ColumnType[]>(() =>
    getDefaultColumnConfig(defaultColumns, name)
  );

  // Обновление колонок извне
  useEffect(() => {
    setColumns(getDefaultColumnConfig(defaultColumns, name));
  }, [defaultColumns]);

  const idsOfVisibleColumns = useMemo(
    () => columns.filter((column) => column.visible).map((column) => column.id),
    [columns]
  );

  /** Изменение видимости колонок */
  const handleChangeVisibility = (id: ColumnType["id"], isVisible: boolean) => {
    let updatedColumns = columns.map((column) => {
      if (column.id === id) {
        return { ...column, visible: !isVisible };
      }
      return column;
    });

    // Пересчитываем ширины колонок
    updatedColumns = calculateColumnsWidth(updatedColumns);

    // Если скрытая колонка имеет сортировку, то её необходимо убрать
    updatedColumns.forEach((column) => {
      if (!column.visible && column.id === sort.column) {
        sort.set(
          sort.column === sort.defaultSort?.column
            ? undefined
            : sort.defaultSort
        );
      }
    });

    if (name) {
      storage.set(`${name}_columns`, updatedColumns);
    }
    setColumns(updatedColumns);
    timestamp.update(TIMESTAMP_TYPES.columns);
  };

  /** Изменение ширины колонки */
  const onChangeWidth = (
    id: ColumnType["id"],
    width: string | `${number}%`
  ) => {
    const updatedColumns = columns.map((column) => {
      if (column.id === id) {
        return { ...column, width };
      }
      return column;
    });

    setColumns(updatedColumns);
    timestamp.update(TIMESTAMP_TYPES.columns);

    if (name) {
      storage.set(`${name}_columns`, updatedColumns);
    }
  };

  return {
    list: columns,
    onChangeVisibility: handleChangeVisibility,
    idsOfVisibleColumns,
    onChangeWidth,
    name,
  };
};
