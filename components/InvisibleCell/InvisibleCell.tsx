import React, { useMemo } from "react";

import * as S from "./styles";

import { useGetSheetContext } from "@UI/Sheet/hooks/sheet";

const SELECTION_ACTION_WIDTH_PERCENT = 5;

/** Компонент заполняющий пустое пространство которое образуется в ячейках таблицы */
export const InvisibleCell: React.FC = () => {
  const {
    columns: { idsOfVisibleColumns, list },
    selection: { mode },
  } = useGetSheetContext();

  const width = useMemo(() => {
    const computedAllVisibleColumnsWidth = list.reduce((acc, item) => {
      if (!item.visible) return acc;

      acc += parseFloat(item.width);
      return acc;
    }, 0);
    const selectionActionWidth = mode ? SELECTION_ACTION_WIDTH_PERCENT : 0;

    return 100 - computedAllVisibleColumnsWidth - selectionActionWidth;
  }, [idsOfVisibleColumns]);

  return width > 0 ? <S.CellWrapper width={`${width}%`} /> : null;
};
