import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

const defaultColumns = [];

describe("Проверка сортировки в хук useSheet", () => {
  it("Проверка установки сортировки колонок", () => {
    const { result } = renderHook(() => useSheet({ defaultColumns }));

    act(() => {
      result.current.sort.set({ column: "name", direction: "ASC" });
    });

    expect(result.current.sort.column).toBe("name");
    expect(result.current.sort.direction).toBe("ASC");
  });

  it("Проверка сброса сортировки при изменении фильтра", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultSort: { column: "name", direction: "ASC" },
        defaultColumns,
      })
    );

    act(() => {
      result.current.sort.set({ column: "name", direction: "ASC" });
      // @ts-ignore
      result.current.filter.model.setValue("user", "Kostya");
      result.current.filter.onChange();
    });

    expect(result.current.sort.column).toBe("name");
    expect(result.current.sort.direction).toBe("ASC");
  });
});
