import { unstable_batchedUpdates } from "react-dom";

import { SheetHookState } from "../sheet";

/**
 * Устанавливает указанные строки в состояние disabled,
 * может быть использовано, когда необходимо после загрузки списка
 * расставить отключенные строки для выбора по дефолту
 */
export const setdisabled =
  <FilterFields, ListRow>(sheetObject: SheetHookState<FilterFields, ListRow>) =>
  (ids: Array<string | number>) => {
    unstable_batchedUpdates(() => {
      ids.forEach((id) => sheetObject.selection.disable(id));
    });
  };
