import { useTimestamp, Timestamp } from "./timestamp";
import { usePagination, PaginationReturnType } from "./pagination";
import { useList, ListReturnType } from "./list";
import { useSorting, Sort, SortReturnType } from "./sorting";
import { useColumnsSettings, ColumnType, ColumnsReturnType } from "./columns";
import { useFilter, FilterValues, FilterReturnType } from "./filter";
import {
  useSelection,
  SELECTION_MODES,
  SelectionReturnType,
} from "./selection";
import { STATE_TYPES, STATES, useStates, StateReturnType } from "./state";

type SheetHook<T, J> = {
  defaultFilter?: FilterValues<T>;
  defaultSort?: Sort<ColumnType["name"]>;
  defaultColumns: Readonly<ColumnType[]>;
  defaultPageSize?: number;
  selectionMode?: typeof SELECTION_MODES[keyof typeof SELECTION_MODES];
  selectionId?: string;
  defaultState?: STATE_TYPES;
  defaultList?: J[];
  hints?: Record<string, string>;
  name?: string;
};

export type SheetHookState<FilterFields, ListRow> = {
  lastUpdatedAt: Timestamp;
  state: StateReturnType;
  selection: SelectionReturnType;
  pagination: PaginationReturnType;
  list: ListReturnType<ListRow>;
  sort: SortReturnType<ColumnType["name"]>;
  columns: ColumnsReturnType;
  filter: FilterReturnType<FilterFields>;
  hints?: Record<string, string>;
};

/**
 * Хук для управления таблицей
 *
 * @example
 * const sheetObject = useSheet({
 *  defaultFilter: { user: null },
 *  defaultColumns: [ { id: 'user', name: 'Имя пользователя', visible: true } ],
 *  defaultList: [ { name: 'Kostya' } ]
 * });
 *
 * return (
 *  <Sheet.Wrapper>
 *    <Sheet.Table>
 *      {(row) => (
 *        <Sheet.Row>
 *          <Sheet.Cell columnId="name">
 *            {item.name}
 *          </Sheet.Cell>
 *        </Sheet.Row>
 *      )}
 *    </Sheet.Table>
 *  </Sheet.Wrapper>
 * );
 */

export const useSheet = <FilterFields, ListRow>(
  params?: SheetHook<FilterFields, ListRow>
): SheetHookState<FilterFields, ListRow> => {
  const timestamp = useTimestamp();
  const state = useStates(params?.defaultState ?? STATES.INITED);
  const list = useList(params?.defaultList);
  const selection = useSelection(
    params.selectionId || "id",
    params?.selectionMode
  );
  const pagination = usePagination(timestamp, params?.defaultPageSize);
  const sort = useSorting(
    timestamp,
    pagination,
    list,
    state,
    selection,
    params?.defaultSort
  );
  const filter = useFilter(
    timestamp,
    pagination,
    list,
    state,
    params?.defaultFilter
  );
  const columns = useColumnsSettings(
    timestamp,
    sort,
    params?.defaultColumns,
    params?.name
  );

  return {
    lastUpdatedAt: timestamp.lastUpdatedAt,
    state,
    pagination,
    selection,
    list,
    sort,
    columns,
    filter,
    hints: params?.hints,
  };
};
