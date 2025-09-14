import { unstable_batchedUpdates } from "react-dom";

import { SheetHookState } from "../sheet";

/**
 * Устанавливает указанные строки в состояние selected,
 * может быть использовано, когда необходимо после загрузки списка
 * расставить выбранные строки по дефолту
 */
export const setselection =
  <FilterFields, ListRow>(sheetObject: SheetHookState<FilterFields, ListRow>) =>
  (ids: Array<string | number>) => {
    unstable_batchedUpdates(() => {
      ids.forEach((id) => sheetObject.selection.select(id));
    });
  };
