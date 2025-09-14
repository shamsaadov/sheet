import { useState } from "react";

import { unstable_batchedUpdates } from "react-dom";

import { TIMESTAMP_TYPES, TimestampReturnType } from "./timestamp";
import { ListReturnType } from "./list";
import { STATES, StateReturnType } from "./state";
import { PaginationReturnType } from "./pagination";
import { SelectionReturnType } from "./selection";

export const SORT_DIRECTIONS = {
  ASC: "ASC",
  DESC: "DESC",
} as const;

export type Sort<ColumnName> = {
  column: ColumnName;
  direction: typeof SORT_DIRECTIONS[keyof typeof SORT_DIRECTIONS];
};

export type SortReturnType<ColumnName> = {
  column: ColumnName;
  direction: typeof SORT_DIRECTIONS[keyof typeof SORT_DIRECTIONS];
  set: (sort: Sort<ColumnName> | null) => void;
  defaultSort: Sort<ColumnName>;
};

/**
 * Хук используется для формирования состояния сортировки
 *
 * @example
 * const timestamp = useTimestamp();
 * const defaultSort = { column: 'name', direction: SORT_DIRECTIONS.DESC };
 * const { column, direction, set } = useSorting(timestamp, defaultSort);
 *
 * useEffect(() => {
 *  fetch('http://random.url', {
 *    body: {
 *      sort: { column, direction }
 *    }
 *  })
 * });
 *
 * return (
 *   <Table.Columns columnSort={column} directionSort={direction} onSort={set} />
 * );
 */
export const useSorting = <List, ColumnName = string>(
  timestamp: TimestampReturnType,
  pagination: PaginationReturnType,
  list: ListReturnType<List>,
  state: StateReturnType,
  selection: SelectionReturnType,
  defaultSort?: Sort<ColumnName>
): SortReturnType<ColumnName> => {
  const [sort, setSort] = useState(defaultSort);

  /** Метод для установки сортировки */
  const set = (sort: Sort<ColumnName> | null) => {
    unstable_batchedUpdates(() => {
      setSort(sort);
      list.set([]);
      state.setState(STATES.LOADING);
      pagination.reset();
      pagination.setLast(false);
      selection.reset();
      timestamp.update(TIMESTAMP_TYPES.sort);
    });
  };

  return {
    column: sort?.column,
    direction: sort?.direction,
    set,
    defaultSort,
  };
};
