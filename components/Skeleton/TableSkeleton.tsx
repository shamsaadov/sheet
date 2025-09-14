import { forwardRef } from "react";

import { RowTableSkeleton } from "./RowTableSkeleton";
import * as S from "./styles";

type Props = {
  rowSize?: number;
};

export const TableSkeleton = forwardRef<HTMLDivElement, Props>(
  ({ rowSize }, ref) => {
    return (
      <S.Wrapper ref={ref}>
        {new Array(rowSize || 8).fill(undefined).map((_, index) => (
          <RowTableSkeleton height={23} key={index} />
        ))}
      </S.Wrapper>
    );
  }
);

TableSkeleton.displayName = "TableSkeleton";
