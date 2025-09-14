import { useState } from "react";

export const TIMESTAMP_TYPES = {
  initial: "INITIAL",
  sort: "SORT",
  pagination: "PAGINATION",
  columns: "COLUMNS",
  filter: "FILTER",
} as const;

export type Timestamp = {
  /** Указывает на то, что являлось фактором изменения */
  type: typeof TIMESTAMP_TYPES[keyof typeof TIMESTAMP_TYPES];
  /** Значение в формате timestamp */
  value: number;
};

export type TimestampReturnType = {
  lastUpdatedAt: Timestamp;
  update: (type: Timestamp["type"]) => void;
};

/**
 * Хук который реализовывает паттерн dirty flag и применяет его на таблице.
 *
 * @example
 * const { lastUpdatedAt, update } = useTimestamp();
 *
 * const handleFilter = () => {
 *  update(TIMESTAMP_TYPES.filter);
 * }
 *
 * return (
 *  <>
 *    <Filter onChange={handleFilter} />
 *    <Button disabled={lastUpdatedAt.type === TIMESTAMP_TYPES.filter}>Test</Button>
 *  </>
 * );
 */
export const useTimestamp = (): TimestampReturnType => {
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Timestamp>({
    type: TIMESTAMP_TYPES.initial,
    value: Date.now(),
  });

  const update = (type: Timestamp["type"]) =>
    setLastUpdatedAt({
      type,
      value: Date.now(),
    });

  return {
    lastUpdatedAt,
    update,
  };
};
