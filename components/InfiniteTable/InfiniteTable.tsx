import { useEffect, useRef } from "react";
import { unstable_batchedUpdates } from "react-dom";

import { useGetSheetContext, STATES } from "../../hooks/sheet";
import { Column } from "../Column";
import { CheckboxHeaderCell } from "../CheckboxCell";
import { NotFound } from "../NotFound";
import { TableSkeleton } from "../Skeleton";
import { RowIndexContext } from "../Row/context";
import { InvisibleCell } from "../InvisibleCell";

import { Row as SkeletonRow } from "./components/SkeletonRow";

import * as S from "./styles";

type InfiniteTableProps = {
  /** Обработчик загрузки новых элементов списка, вызывается когда пользователь доскролил до конца списка */
  onLoad?: () => void;
  children?: (row: any, index: number) => React.ReactNode;
};

/** Компонент таблицы с бесконечно загрузкой. Может быть использован в компоненте Sheet.Wrapper */
export const InfiniteTable: React.FC<InfiniteTableProps> = ({
  children,
  onLoad,
}) => {
  const {
    pagination: {
      state: { count, size, isLast },
      setCount,
    },
    selection: { mode },
    columns: { list },
    state: { state, setState },
    list: { data },
  } = useGetSheetContext();

  const endRef = useRef(null);
  const scrollAreaRef = useRef(null);

  const isLoading = state === STATES.LOADING;
  const noData = data.length === 0 && !isLoading;

  const observerCallback = (entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && !isLoading && !isLast) {
      unstable_batchedUpdates(() => {
        setState(STATES.LOADING);
        setCount((count) => count + size);
      });
      onLoad?.();
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(observerCallback, {
      root: scrollAreaRef.current,
      threshold: 0,
    });

    if (endRef.current) observer.observe(endRef.current);
    return () => {
      if (endRef.current) observer.disconnect();
    };
  }, [count, state, data?.length]);

  return (
    <S.TableWrapper ref={scrollAreaRef} data-test-id="infinite-table-wrapper">
      <S.TableHeaderWrapper>
        {mode && <CheckboxHeaderCell disabled={noData} />}
        {list.map((column) => (
          <Column key={column.id} tableRef={scrollAreaRef} {...column} />
        ))}
        <InvisibleCell />
      </S.TableHeaderWrapper>
      <S.TableContentWrapper>
        {isLoading && !data?.length ? (
          <TableSkeleton rowSize={count} />
        ) : noData ? (
          <NotFound />
        ) : (
          <div>
            {data.map((row, index) => (
              <RowIndexContext.Provider value={index} key={index}>
                {children(row, index)}
              </RowIndexContext.Provider>
            ))}

            {!isLast ? (
              <RowIndexContext.Provider value={data.length + 1} key="last">
                <SkeletonRow rowRef={endRef} />
              </RowIndexContext.Provider>
            ) : null}
          </div>
        )}
      </S.TableContentWrapper>
    </S.TableWrapper>
  );
};
