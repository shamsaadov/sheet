import { useState } from "react";

export type ListReturnType<ListRow> = {
  data: ListRow[];
  append: (item: ListRow[]) => void;
  remove: (index: number) => void;
  replace: (item: ListRow, index: number) => void;
  set: (list: ListRow[]) => void;
};

/**
 * Хук для управления списком данных
 *
 * @example
 * const { list, append, remove, replace, set } = useList(defaultList);
 *
 * @param defaultList Изначальный список
 */
export const useList = <ListRow>(
  defaultList: ListRow[] = []
): ListReturnType<ListRow> => {
  const [data, setList] = useState(defaultList);

  /** Добавление элементов в конец списка */
  const append = (item: ListRow[]) => {
    setList((prevList) => [...prevList, ...item]);
  };

  /** Удаление элемента из списка по индексу */
  const remove = (index: number) => {
    setList((prevList) => prevList.filter((_, i) => i !== index));
  };

  /** Замена элемента в списке по индексу */
  const replace = (item: ListRow, index: number) => {
    setList((prevList) => {
      const newList = [...prevList];
      newList[index] = item;
      return newList;
    });
  };

  /** Полная замена списка */
  const set = (newList: ListRow[]) => {
    setList(newList);
  };

  return {
    data,
    append,
    remove,
    replace,
    set,
  };
};
