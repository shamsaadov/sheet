import { SheetHookState } from "../sheet";

import { onload } from "./onload";
import { onsync } from "./onsync";
import { setselection } from "./setselection";
import { setdisabled } from "./setdisabled";
import { onremove } from "./onremove";
import { onappend } from "./onappend";
import { oninsert } from "./oninsert";
import { setfilter } from "./setfilter";

export const useHandlers = <FilterFields, ListRow>(
  sheetObject: SheetHookState<FilterFields, ListRow>
) => ({
  onLoad: onload(sheetObject),
  onSync: onsync(sheetObject),
  onRemove: onremove,
  onAppend: onappend,
  onInsert: oninsert,
  setSelection: setselection(sheetObject),
  setDisabled: setdisabled(sheetObject),
  setFilter: setfilter(sheetObject),
});
