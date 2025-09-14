import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

import { SELECTION_MODES } from "../index";

const defaultColumns = [];

describe("Проверка выбора в хук useSheet", () => {
  it("Проверка корректной работы выборки элементов", () => {
    const { result } = renderHook(() =>
      useSheet({
        selectionMode: SELECTION_MODES.MULTIPLY,
        defaultColumns,
      })
    );

    act(() => {
      result.current.selection.select(1);
    });

    expect(result.current.selection.list).toEqual([1]);

    act(() => {
      result.current.selection.select(2);
    });

    expect(result.current.selection.list).toEqual([1, 2]);

    act(() => {
      result.current.selection.unselect(1);
    });

    expect(result.current.selection.list).toEqual([2]);
  });

  it("Проверка сброса селекшена при изменении сортировки", () => {
    const { result } = renderHook(() =>
      useSheet({
        selectionMode: SELECTION_MODES.MULTIPLY,
        defaultSort: { column: "name", direction: "ASC" },
        defaultFilter: { user: "" },
        defaultColumns,
      })
    );

    act(() => {
      result.current.selection.select(1);
      result.current.selection.select(2);
      result.current.sort.set({ column: "name", direction: "ASC" });
      result.current.filter.model.setValue("user", "Kostya");
      result.current.filter.onChange();
    });

    expect(result.current.selection.list).toEqual([]);
  });

  it("Проверка изменения режима выбора на одиночный", () => {
    const { result } = renderHook(() =>
      useSheet({
        selectionMode: SELECTION_MODES.SINGLE,
        defaultColumns,
      })
    );

    act(() => {
      result.current.selection.select(1);
      result.current.selection.select(2);
    });

    expect(result.current.selection.list).toEqual([2]);
  });
});
