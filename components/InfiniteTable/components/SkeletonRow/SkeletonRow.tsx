import React, { useRef } from "react";

import { RowTableSkeleton } from "../../../Skeleton";

import * as S from "./styles";

type RowProps = {
  /** Обработчик клика на строку, может использоваться для перехода или открытия других окон */
  onClick?: () => void;
  rowRef?: React.MutableRefObject<HTMLDivElement>;
};

type RowType = React.FC<RowProps>;

/** Компонент строки таблицы, может быть использован только в компонентах Sheet.Table/Sheet.InfiniteTable */
export const Row: RowType = ({ rowRef: externalRowRef }) => {
  const rowRef = useRef<HTMLDivElement>();

  const composeRef = (node) => {
    rowRef.current = node;
    externalRowRef.current = node;
  };

  return (
    <S.TableRow ref={composeRef}>
      <RowTableSkeleton height={20} />
    </S.TableRow>
  );
};
