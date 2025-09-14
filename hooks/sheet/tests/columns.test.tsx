import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";
import { ColumnType } from "../columns";

const COLUMNS_KEYS = {
  NAME: "userName",
  SURNAME: "userSurname",
};

const defaultColumns: ColumnType[] = [
  {
    id: COLUMNS_KEYS.NAME,
    name: "Имя",
    sortable: true,
    width: "30%",
    visible: true,
  },
  {
    id: COLUMNS_KEYS.SURNAME,
    name: "Фамилия",
    sortable: true,
    width: "30%",
    visible: false,
  },
];

describe("Проверка настройки колонок в хуке useSheet", () => {
  it("Проверка инициализации колонок", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultColumns,
      })
    );

    expect(result.current.columns.list.length).toEqual(defaultColumns.length);
  });

  it("Проверка идентификатора видимых колонок", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultColumns,
      })
    );

    expect(result.current.columns.idsOfVisibleColumns).toEqual([
      COLUMNS_KEYS.NAME,
    ]);
  });

  it("Проверка изменения видимости колонок", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultColumns,
      })
    );

    act(() => {
      result.current.columns.onChangeVisibility(COLUMNS_KEYS.SURNAME, false);
    });

    expect(result.current.columns.idsOfVisibleColumns).toEqual([
      COLUMNS_KEYS.NAME,
      COLUMNS_KEYS.SURNAME,
    ]);
  });

  it("Проверка если скрытая колонка имеет сортировку, то колонку необходимо убрать и обнулить сортировку", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultColumns,
        defaultSort: {
          column: COLUMNS_KEYS.NAME,
          direction: "ASC",
        },
      })
    );

    act(() => {
      result.current.columns.onChangeVisibility(COLUMNS_KEYS.NAME, true);
    });

    expect(result.current.sort.column).toBe(undefined);
    expect(result.current.columns.idsOfVisibleColumns).toEqual([]);
  });
});
