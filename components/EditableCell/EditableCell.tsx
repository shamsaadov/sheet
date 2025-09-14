import React, { useMemo } from "react";

import * as S from "./styles";

import { useGetSheetContext } from "@UI/Sheet/hooks/sheet";

type EditableCellProps = {
  /** Идентификатор колонки из конфигурации defaultColumns в useSheet */
  columnId: string;
  children: React.ReactNode;
};

/** Редактируемая ячейка. Используется для стилизации стандартных полей ввода в табличном Layout. Может быть использована в Sheet.Row */
export const EditableCell: React.FC<EditableCellProps> = ({
  columnId,
  children,
}) => {
  const {
    columns: { list },
  } = useGetSheetContext();

  const column = useMemo(
    () => list.find((col) => col.id === columnId),
    [list, columnId]
  );

  return <S.CellWrapper width={column.width}>{children}</S.CellWrapper>;
};
