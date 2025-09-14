import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

const defaultColumns = [];

describe("Проверка пагинации в хук useSheet", () => {
  it("Проверка сброса пагинации при изменении фильтра", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultFilter: { user: "" },
        defaultColumns,
      })
    );

    act(() => {
      result.current.filter.model.setValue("user", "Kostya");
      result.current.filter.onChange();
    });

    expect(result.current.pagination.state.currentPageNumber).toBe(0);
    expect(result.current.pagination.state.isLast).toBe(false);
  });

  it("Проверка изменения размера страницы", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultPageSize: 10,
        defaultColumns,
      })
    );

    act(() => {
      result.current.pagination.setCount(20);
    });

    expect(result.current.pagination.state.count).toBe(20);
  });
});
