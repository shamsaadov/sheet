import { unstable_batchedUpdates } from "react-dom";

import { SheetHookState } from "../sheet";

/**
 * Устанавливает значения фильтров, когда они уже отрендерены
 */
export const setfilter =
  <FilterFields, ListRow>(sheetObject: SheetHookState<FilterFields, ListRow>) =>
  (values: FilterFields) => {
    sheetObject.filter.model.reset();
    sheetObject.filter.filterUIForm.form.reset();

    unstable_batchedUpdates(() => {
      Object.keys(values).forEach((key) => {
        sheetObject.filter.model.setValue(key as any, values[key]);
        sheetObject.filter.filterUIForm.form.setValue(key as any, values[key]);
      });
    });
  };
