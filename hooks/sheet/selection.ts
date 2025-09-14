import { useState } from "react";

export const SELECTION_MODES = {
  MULTIPLY: "multiply",
  SINGLE: "single",
} as const;

export type SelectionReturnType = {
  mode: typeof SELECTION_MODES[keyof typeof SELECTION_MODES];
  selectionId: string;
  list: Array<string | number>;
  select: (id: string | number) => void;
  unselect: (id: string | number) => void;
  reset: () => void;
  disabled: Array<string | number>;
  disable: (id: string | number) => void;
  resetDisabled: () => void;
};

/**
 * Хук для управления выбором элементов
 *
 * @example
 * const { selection, select, unselect, resetSelection, mode } = useSelection(SELECTION_MODES.SINGLE);
 *
 * @param mode Режим выбора (одиночный или множественный)
 */
export const useSelection = (
  selectionId: string,
  mode?: typeof SELECTION_MODES[keyof typeof SELECTION_MODES]
): SelectionReturnType => {
  const [selection, setSelection] = useState<Array<number | string>>([]);
  const [disabled, setDisabled] = useState<Array<number | string>>([]);

  /** Добавление элемента в выбор */
  const select = (id: number | string) => {
    setSelection((old) => {
      if (mode === SELECTION_MODES.SINGLE) {
        return old.includes(id) ? [] : [id];
      } else {
        return [...old, id];
      }
    });
  };

  /** Удаление элемента из выбора */
  const unselect = (id: number | string) => {
    setSelection((selectedList) =>
      selectedList.filter((selectedId) => selectedId !== id)
    );
  };

  /** Добавление отключенного элемента для выбора */
  const disable = (id: number | string) => {
    setDisabled((old) => [...old, id]);
  };

  /** Сброс выбора */
  const resetSelection = () => {
    setSelection([]);
  };

  /** Сброс отключенных элементов для выбора */
  const resetDisabled = () => {
    setDisabled([]);
  };

  return {
    mode,
    selectionId,
    list: selection,
    select,
    unselect,
    reset: resetSelection,
    disable,
    disabled,
    resetDisabled,
  };
};
