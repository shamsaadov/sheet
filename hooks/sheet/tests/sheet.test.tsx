import { renderHook } from "@testing-library/react-hooks";

import { useSheet } from "../sheet";

import { SELECTION_MODES, STATES } from "../index";

const defaultColumns = [
  {
    id: "user",
    name: "Имя пользователя",
    visible: true,
    sortable: false,
  },
];

describe("Проверка хука useSheet", () => {
  it("Проверка использования параметров при инициализации", () => {
    const { result } = renderHook(() =>
      useSheet({
        defaultFilter: { user: null },
        defaultColumns,
        defaultPageSize: 10,
        selectionMode: SELECTION_MODES.SINGLE,
        defaultState: STATES.INITED,
        defaultList: [{ name: "Kostya" }],
      })
    );

    expect(result.current.state.state).toBe(STATES.INITED);
    expect(result.current.pagination.state.size).toBe(10);
    expect(result.current.filter.model.getValues()).toEqual({ user: null });
    expect(result.current.selection.mode).toBe(SELECTION_MODES.SINGLE);
    expect(result.current.selection.list).toEqual([]);
    expect(result.current.list.data).toEqual([{ name: "Kostya" }]);
  });
});
