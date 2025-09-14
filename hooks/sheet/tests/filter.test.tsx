import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

const defaultColumns = [];

describe("Проверка фильтрации в хук useSheet", () => {
  it("Проверка сброса фильтра", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultFilter: { user: "initial" },
        defaultColumns,
      })
    );

    act(() => {
      result.current.filter.model.reset();
    });

    expect(result.current.filter.model.getValues()).toEqual({
      user: "initial",
    });
  });

  it("Проверка сброса фильтра при изменении фильтра", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultFilter: { user: "initial" },
        defaultColumns,
      })
    );

    act(() => {
      result.current.filter.model.setValue("user", "new value");
      result.current.filter.onChange();
    });

    expect(result.current.filter.model.getValues()).toEqual({
      user: "new value",
    });
  });
});
