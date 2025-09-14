import { renderHook, act } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

import { STATES } from "../index";

const defaultColumns = [];

describe("Проверка состояния в хук useSheet", () => {
  it("Проверка изменения состояния при вызове методов", () => {
    const { result } = renderHook(() => useSheet({ defaultColumns }));

    act(() => {
      result.current.state.setState(STATES.LOADING);
    });

    expect(result.current.state.state).toBe(STATES.LOADING);

    act(() => {
      result.current.state.setState(STATES.LOADED);
    });

    expect(result.current.state.state).toBe(STATES.LOADED);
  });
});
