import { useState, useMemo } from "react";

import { TIMESTAMP_TYPES, TimestampReturnType } from "./timestamp";

export type PaginationReturnType = {
  state: {
    currentPageNumber: number;
    count: number;
    range: {
      limit: number;
      offset: number;
    };
    size: number;
    isLast: boolean;
  };
  reset: () => void;
  setCount: (pageSize: React.SetStateAction<number>) => void;
  setLast: React.Dispatch<React.SetStateAction<boolean>>;
};

const DEFAULT_PAGE_SIZE = 20;

/**
 * Хук для формирования состояния пагинации.
 * Может быть использован как для классической пагинации,
 * так и для бесконечной подгрузки.
 *
 * @example
 * const timestamp = useTimestamp();
 * const DEFAULT_PAGE_SIZE = 20;
 * const { pagination, set, reset, setCount } = usePagination(timestamp, DEFAULT_PAGE_SIZE);
 */
export const usePagination = (
  timestamp: TimestampReturnType,
  defaultPageSize?: number
): PaginationReturnType => {
  const [page, setPage] = useState(0);
  const [isLast, setLast] = useState(false);
  const [count, setPageCount] = useState(defaultPageSize || DEFAULT_PAGE_SIZE);

  /** Метод для сброса пагинации */
  const reset = () => {
    setPage(0);
    timestamp.update(TIMESTAMP_TYPES.pagination);
  };

  /** Метод для установки количества элементов на странице */
  const setCount = (pageSize: React.SetStateAction<number>) => {
    setPageCount(pageSize);
    timestamp.update(TIMESTAMP_TYPES.pagination);
  };

  // Состояниие пагинации
  const pagination = useMemo(
    () => ({
      currentPageNumber: page,
      count,
      range: {
        limit: count,
        offset: page * count,
      },
      size: defaultPageSize || DEFAULT_PAGE_SIZE,
      isLast,
    }),
    [page, count, isLast, defaultPageSize]
  );

  return {
    state: pagination,
    reset,
    setCount,
    setLast,
  };
};
