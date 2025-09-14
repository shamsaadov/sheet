import { useRef } from "react";

import { useGetSheetContext, STATES } from "../../hooks/sheet";
import { Column } from "../Column";
import { CheckboxHeaderCell } from "../CheckboxCell";
import { TableSkeleton } from "../Skeleton";
import { NotFound } from "../NotFound";
import { RowIndexContext } from "../Row/context";
import { InvisibleCell } from "../InvisibleCell";

import * as S from "./styles";

type TableProps = {
  children?: (row: any, index: number) => React.ReactNode;
  checkboxHeader?: boolean;
};

/** Компонент фиксированной таблицы, которая содержит полностью загруженный список без пагинации. Может быть использован только внутри Sheet.Wrapper */
export const Table: React.FC<TableProps> = ({
  children,
  checkboxHeader = true,
}) => {
  const {
    selection: { mode },
    pagination: {
      state: { count },
    },
    columns: { list },
    state: { state },
    list: { data },
  } = useGetSheetContext();

  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>();

  const isLoading = state === STATES.LOADING;
  const noData = data.length === 0 && !isLoading;

  return (
    <S.TableWrapper noData={noData} ref={containerRef}>
      <S.TableHeaderWrapper>
        {mode && (
          <CheckboxHeaderCell disabled={noData} isHide={!checkboxHeader} />
        )}
        {list.map((column) => (
          <Column key={column.id} tableRef={containerRef} {...column} />
        ))}
        <InvisibleCell />
      </S.TableHeaderWrapper>
      <S.TableContentWrapper>
        {isLoading ? (
          <TableSkeleton rowSize={count} />
        ) : noData ? (
          <NotFound />
        ) : (
          <div ref={contentRef}>
            {data.map((row, index) => (
              <RowIndexContext.Provider value={index} key={index}>
                {children(row, index)}
              </RowIndexContext.Provider>
            ))}
          </div>
        )}
      </S.TableContentWrapper>
    </S.TableWrapper>
  );
};
