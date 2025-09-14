import React, { useRef, useMemo } from "react";
import { ColorName, T as Typo } from "@admiral-ds/react-ui";

import { useRowIndex, useRowExpanded } from "../Row/context";

import * as S from "./styles";

import { ErrorHint } from "./components/ErrorHint";

import { useGetSheetContext, ColumnType } from "@UI/Sheet/hooks/sheet";
import { Tooltip } from "@UI/Overlays/Tooltip";

type ChildrenRenderProps = (value: any) => React.ReactNode;

type CellProps = {
  /** Идентификатор колонки из конфигурации defaultColumns в useSheet */
  columnId: ColumnType["name"];
  children?: React.ReactNode | ChildrenRenderProps;
  /** Текст при наведении на ячейку */
  hintText?: string;
  styles?: { color?: ColorName; background?: string };
  error?: string;
};

/** Компонент ячейки таблицы. Может быть использован только внутри компонент Sheet.Row */
export const Cell: React.FC<CellProps> = ({
  columnId,
  children,
  hintText,
  styles = {},
  error,
}) => {
  const {
    list: { data },
    columns,
  } = useGetSheetContext();
  const rowIndex = useRowIndex();
  const isExpandRow = useRowExpanded();

  const isFirstVisibleCell = useMemo(() => {
    const index = columns.list.findIndex((col) => col.id === columnId);

    if (index === 0) return true;

    let result = true;

    for (let i = 0; i < index; i++) {
      if (columns.list[i].visible === false) continue;
      else {
        result = false;
        break;
      }
    }

    return result;
  }, [columns.list, columnId]);

  const column = useMemo(
    () => columns.list.find((col) => col.id === columnId),
    [columns.list, columnId]
  );

  const value = data?.[rowIndex]?.[columnId];

  const cellRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const getHasOverFlow = () => {
    const textWidth = wrapperRef.current?.scrollWidth ?? 0;
    const columnWidth = cellRef.current?.offsetWidth ?? 0;
    const HORIZONTAL_PADDING = 20;
    const SPACE_FOR_DOTS = 20;
    const hasOverflow =
      textWidth > columnWidth - HORIZONTAL_PADDING - SPACE_FOR_DOTS;
    return hasOverflow;
  };

  const childElem = children
    ? typeof children === "function"
      ? children(value)
      : children
    : value;

  const dataTestId = `cell-${columnId}`;

  if (!column) {
    console.warn(`ColumnId ${columnId} не найден в настройках колонок.`);
    return null;
  }

  if (!column.visible) return null;

  const cellWidth =
    isFirstVisibleCell && isExpandRow
      ? `calc(${column.width} - 32px)`
      : column.width;

  if (!hintText && typeof childElem !== "string") {
    return (
      <S.CellWrapper
        width={cellWidth}
        ref={cellRef}
        background={styles?.background ? styles.background : "none"}
        padding={error ? "0" : null}
        data-test-id={dataTestId}
      >
        {error ? (
          <S.ErrorContent>
            <S.CellContent ref={wrapperRef}>
              <Typo
                font="Additional/XS"
                color={styles?.color ? styles.color : "Neutral/Neutral 90"}
              >
                {childElem}
              </Typo>
            </S.CellContent>
            <ErrorHint text={error} />
          </S.ErrorContent>
        ) : (
          <S.CellContent ref={wrapperRef}>
            <Typo
              font="Additional/XS"
              color={styles?.color ? styles.color : "Neutral/Neutral 90"}
            >
              {childElem}
            </Typo>
          </S.CellContent>
        )}
      </S.CellWrapper>
    );
  }

  return error ? (
    <S.CellWrapper
      width={column.width}
      ref={cellRef}
      background={styles?.background ? styles.background : "none"}
      padding={error ? "0" : null}
      data-test-id={dataTestId}
    >
      <S.ErrorContent>
        <Tooltip.Container positionX="left" mode="hover">
          <Tooltip.Trigger>
            {({ triggerRef, onHide, onShow }) => (
              <S.ErrorContentWrapper
                onMouseEnter={() => {
                  const isOverflow = getHasOverFlow();
                  if (isOverflow) onShow();
                }}
                onMouseLeave={onHide}
              >
                <S.CellContent ref={wrapperRef}>
                  <Typo
                    font="Additional/XS"
                    color={styles?.color ? styles.color : "Neutral/Neutral 90"}
                    ref={triggerRef}
                  >
                    {childElem}
                  </Typo>
                </S.CellContent>
                {/* Контейнер помещен внутрь, чтобы отрабатывали события onMouseEnter/leave корректно */}
                <Tooltip.Content>{hintText || childElem}</Tooltip.Content>
              </S.ErrorContentWrapper>
            )}
          </Tooltip.Trigger>
        </Tooltip.Container>
        <ErrorHint text={error} />
      </S.ErrorContent>
    </S.CellWrapper>
  ) : (
    <Tooltip.Container positionX="left" mode="hover">
      <Tooltip.Trigger>
        {({ triggerRef, onHide, onShow }) => (
          <S.CellWrapper
            width={cellWidth}
            ref={cellRef}
            onMouseEnter={() => {
              const isOverflow = getHasOverFlow();
              if (isOverflow) onShow();
            }}
            onMouseLeave={onHide}
            background={styles?.background ? styles.background : "none"}
            data-test-id={dataTestId}
          >
            <S.CellContent ref={wrapperRef}>
              <Typo
                font="Additional/XS"
                color={styles?.color ? styles.color : "Neutral/Neutral 90"}
                ref={triggerRef}
              >
                {childElem}
              </Typo>
            </S.CellContent>
            {/* Контейнер помещен внутрь, чтобы отрабатывали события onMouseEnter/leave корректно */}
            <Tooltip.Content>{hintText || childElem}</Tooltip.Content>
          </S.CellWrapper>
        )}
      </Tooltip.Trigger>
    </Tooltip.Container>
  );
};
