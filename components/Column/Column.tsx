import { useRef } from "react";
import { T as Typo } from "@admiral-ds/react-ui";
import { ReactComponent as ArrowDownOutline } from "@admiral-ds/icons/build/system/ArrowDownOutline.svg";
import { ReactComponent as HelpOutline } from "@admiral-ds/icons/build/service/HelpOutline.svg";
import { ReactComponent as ArrowUpOutline } from "@admiral-ds/icons/build/system/ArrowUpOutline.svg";

import { useGetSheetContext, ColumnType } from "../../hooks/sheet";

import * as S from "./styles";

import { Tooltip } from "@UI/Overlays/Tooltip";

type ColumnsProps = ColumnType & {
  tableRef: React.MutableRefObject<HTMLElement>;
};

const calculateResizerPosition = (table: HTMLElement, cursorX: number) => {
  const tableBox = table.getBoundingClientRect();
  return cursorX - tableBox.left + table.scrollLeft;
};

const pxToPercent = (px: number, width: number): number => (px * 100) / width;

const MIN_COLUMN_WIDTH_PERCENT = 5;

export const Column: React.FC<ColumnsProps> = ({
  id,
  name,
  width,
  sortable,
  visible,
  hintKey,
  required,
  tableRef,
}) => {
  const {
    list: { data },
    sort: { column, direction, set },
    selection: { mode },
    columns: { onChangeWidth, name: sheetName },
    hints,
  } = useGetSheetContext();

  const textRef = useRef<HTMLSpanElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  const resizeLineRef = useRef<HTMLDivElement>(null);

  const noData = !data.length;

  const isActiveSort = column === id;
  const SortIcon = direction === "DESC" ? ArrowDownOutline : ArrowUpOutline;

  const handleMouseMove = (e: MouseEvent) => {
    const table = tableRef.current;
    const resizeLinePosition = calculateResizerPosition(table, e.clientX);
    const tableWidth = table.getBoundingClientRect().width;

    const columnLeft =
      columnRef.current.getBoundingClientRect().left -
      table.getBoundingClientRect().left +
      table.scrollLeft;

    const minResizePosition =
      columnLeft + (MIN_COLUMN_WIDTH_PERCENT * tableWidth) / 100;

    resizeLineRef.current.style.left = `${Math.max(
      resizeLinePosition,
      minResizePosition
    )}px`;
  };
  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);

    const columnRight = parseInt(resizeLineRef.current.style.left) + 3;
    const columnLeft =
      columnRef.current.getBoundingClientRect().left -
      tableRef.current.getBoundingClientRect().left +
      tableRef.current.scrollLeft;
    const columnWidth = columnRight - columnLeft;
    const tableWidth = tableRef.current.getBoundingClientRect().width;
    const percentColumnWidth = pxToPercent(columnWidth, tableWidth);

    onChangeWidth(
      id,
      `${
        percentColumnWidth > MIN_COLUMN_WIDTH_PERCENT
          ? percentColumnWidth
          : MIN_COLUMN_WIDTH_PERCENT
      }%`
    );

    resizeLineRef.current.style.display = "none";
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    resizeLineRef.current.style.display = "block";
    resizeLineRef.current.style.left = `${calculateResizerPosition(
      tableRef.current,
      e.clientX
    )}px`;

    const tableHeight = tableRef.current.getBoundingClientRect().height;
    resizeLineRef.current.style.height = tableHeight - 20 + "px";

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleSort = () => {
    if (!sortable || noData) return null;

    if (!isActiveSort) {
      set({ column: id, direction: "ASC" });
    } else if (isActiveSort) {
      set({ column: id, direction: direction === "ASC" ? "DESC" : "ASC" });
    }
  };

  const getHasOverFlow = (wrapperRef: React.MutableRefObject<HTMLElement>) => {
    const textWidth = textRef.current?.offsetWidth;
    const wrapperWidth = wrapperRef.current?.offsetWidth;
    const hasOverflow = textWidth > wrapperWidth;

    return hasOverflow;
  };

  const hintText = hintKey ? hints?.[hintKey] : null;

  const canResize = Boolean(sheetName);

  return visible ? (
    <>
      <S.ResizeLine data-test-id="resize-line" ref={resizeLineRef} />
      <S.ColumnWrapper
        mode={mode}
        ref={columnRef}
        width={width}
        sortable={sortable}
        isActiveSort={isActiveSort}
      >
        <Tooltip.Container appearance="dark" mode="hover" positionX="left">
          <Tooltip.Trigger>
            {({ triggerRef, onShow, onHide }) => (
              <S.TextWrapper
                ref={triggerRef}
                onMouseEnter={() => {
                  const isOverflow = getHasOverFlow(triggerRef);
                  if (isOverflow) onShow();
                }}
                onClick={handleSort}
                onMouseLeave={onHide}
              >
                <Typo font="Subtitle/Subtitle 3" ref={textRef}>
                  {name}
                </Typo>
              </S.TextWrapper>
            )}
          </Tooltip.Trigger>
          <Tooltip.Content showCopyButton={false}>{name}</Tooltip.Content>
        </Tooltip.Container>
        {required && <S.RequiredStar sortable={sortable}>*</S.RequiredStar>}
        {sortable ? (
          <S.IconWrapper data-test-id="sortable-icon" onClick={handleSort}>
            <SortIcon width={16} height={16} color="red" />
          </S.IconWrapper>
        ) : null}
        {hintText ? (
          <Tooltip.Container>
            <Tooltip.Trigger>
              {({ triggerRef, onToggle }) => (
                <S.HintWrapper onClick={onToggle}>
                  <HelpOutline
                    height={20}
                    width={20}
                    ref={
                      triggerRef as any as React.MutableRefObject<SVGSVGElement>
                    }
                  />
                </S.HintWrapper>
              )}
            </Tooltip.Trigger>
            <Tooltip.Content>{hintText}</Tooltip.Content>
          </Tooltip.Container>
        ) : null}
        {canResize && (
          <S.ResizeHandle onMouseDown={(e) => handleMouseDown(e)} />
        )}
      </S.ColumnWrapper>
    </>
  ) : null;
};
