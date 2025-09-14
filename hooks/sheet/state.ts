import { useState } from "react";

export const STATES = {
  /** Список инициализирован, дефолтное состояние списка. */
  INITED: "inited",
  /** Список загружается, состояние следуется использовать при загрузке данных для списка. */
  LOADING: "loading",
  /** Список загружен, состояние используется, чтобы перейти от отображения лоадеров к отображению списка. */
  LOADED: "loaded",
} as const;

export type STATE_TYPES = typeof STATES[keyof typeof STATES];

export type StateReturnType = {
  state: STATE_TYPES;
  setState: React.Dispatch<React.SetStateAction<STATE_TYPES>>;
};

/**
 * Хук для управления состоянием списка.
 * Позволяет устанавливать и получать текущее состояние списка,
 * например, инициализация, загрузка, загружено.
 *
 * @example
 * const { state, setState } = useStates(STATES.INITED);
 * setState(STATES.LOADING);
 *
 * @param {STATE_TYPES} defaultState - начальное состояние списка
 * @returns {object} - текущее состояние и функция для его обновления
 * @property {STATE_TYPES} state - текущее состояние списка
 * @property {function} setState - функция для установки нового состояния
 */
export const useStates = (defaultState: STATE_TYPES): StateReturnType => {
  const [state, setState] = useState(defaultState);

  return {
    state,
    setState,
  };
};
