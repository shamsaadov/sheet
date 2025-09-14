import React, { Children, useState, useRef } from "react";

import { useGetSheetContext } from "../../hooks/sheet";
import { CheckboxCell } from "../CheckboxCell";
import { InvisibleCell } from "../InvisibleCell";
import { RowCanExpandContext, useRowIndex } from "../Row/context";
import { ActionList } from "../ActionList";

import { Cell } from "../Cell";
import { EditableCell } from "../EditableCell";

import { ExpandButton } from "./components/ExpandButton";
import { ExpandContent } from "./components/ExpandContent";

import * as S from "./styles";

type RowProps = {
  /** Обработчик клика на строку, может использоваться для перехода или открытия других окон */
  onClick?: () => void;
  /** Флаг обозначающий, является ли строка аккордеоном */
  canExpand?: boolean;
};

type RowType = React.FC<RowProps> & { ExpandContent: typeof ExpandContent };

/** Компонент строки таблицы, может быть использован только в компонентах Sheet.Table/Sheet.InfiniteTable */
export const Row: RowType = ({ children, onClick, canExpand }) => {
  const {
    selection: { mode },
    columns: { name: sheetName },
  } = useGetSheetContext();
  const rowIndex = useRowIndex();
  const [isExpand, setExpand] = useState(false);
  const rowRef = useRef<HTMLDivElement>();

  let actions;
  const cells = [];
  let expandContent;

  Children.toArray(children).forEach((elem: React.ReactElement) => {
    if (elem.type === ActionList) {
      actions = elem;
    } else if (elem.type === ExpandContent) {
      expandContent = elem;
    } else if (elem.type === Cell || elem.type === EditableCell) {
      cells.push(elem);
    } else {
      console.warn("Используется неподдерживаемый компонент в Sheet.Row");
    }
  });

  const handleExpand = () => {
    setExpand((v) => !v);
  };

  const dataTestId =
    sheetName && rowIndex !== undefined
      ? `${sheetName}_row_${rowIndex}`
      : "sheet_table_row";

  return (
    <RowCanExpandContext.Provider value={canExpand}>
      <S.TableRow onClick={onClick} ref={rowRef} data-test-id={dataTestId}>
        <S.RowItems>
          {mode && <CheckboxCell />}
          {canExpand && (
            <ExpandButton isExpand={isExpand} onClick={handleExpand} />
          )}
          {cells}
          <InvisibleCell />
          {actions}
        </S.RowItems>
        {isExpand ? <div>{expandContent}</div> : null}
      </S.TableRow>
    </RowCanExpandContext.Provider>
  );
};

Row.ExpandContent = ExpandContent;
