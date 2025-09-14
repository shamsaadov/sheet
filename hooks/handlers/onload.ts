import { STATES, SheetHookState } from "../sheet";

/**
 * Приводит состояние списка в Загружен
 * Можно использовать когда список загружен из API
 */
export const onload =
  <FilterFields, ListRow>(sheetObject: SheetHookState<FilterFields, ListRow>) =>
  (list: typeof sheetObject["list"]["data"], isLast: boolean) => {
    sheetObject.list.set(list);
    sheetObject.state.setState(STATES.LOADED);
    if (isLast) sheetObject.pagination.setLast(isLast);
  };
