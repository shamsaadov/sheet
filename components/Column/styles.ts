import styled from "styled-components/macro";

import { ROW_HEIGHT } from "@UI/Sheet/constants";

export const RequiredStar = styled.span<{
  sortable: boolean;
  children: React.ReactNode;
}>`
  ${(p) => (p.sortable ? "" : "flex: 1 0 0;")}
  color: red;
  margin-right: 8px;
  margin-left: 4px;
  font-size: 16px;
`;

export const IconWrapper = styled.div<{
  onClick: React.MouseEventHandler;
  children: React.ReactNode;
}>`
  display: flex;
  transition: 0.3s ease opacity;
`;

export const TooltipWrapper = styled.span`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const TextWrapper = styled.span<{
  ref?: any;
  children: React.ReactNode;
  onMouseEnter: React.MouseEventHandler;
  onMouseLeave: React.MouseEventHandler;
  onClick: React.MouseEventHandler;
}>`
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`;

export const ColumnWrapper = styled.div<{
  children: React.ReactNode;
  width: string;
  sortable: boolean;
  isActiveSort: boolean;
  mode?: string;
  ref: React.RefObject<HTMLDivElement>;
}>`
  height: ${ROW_HEIGHT}px;
  justify-content: space-between;
  position: relative;
  padding: 10px 12px 9px;
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  width: ${(p) => p.width};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  user-select: none;
  cursor: ${(p) => (p.sortable ? "pointer" : "default")};

  &:first-of-type {
    width: ${(p) => (p.mode ? `calc(${p.width} + 40px)` : p.width)};
  }

  &::after {
    content: " ";
    position: absolute;
    top: 0;
    right: 0;
    height: 16px;
    margin-top: 12px;
    width: 1px;
    background: ${(p) => p.theme.color["Neutral/Neutral 20"]};
  }

  & ${IconWrapper} {
    flex: 1 0 0;
    opacity: ${(p) => (p.isActiveSort ? 1 : 0)};
  }

  &:hover ${IconWrapper} {
    opacity: 1;
  }

  & ${IconWrapper} svg path {
    fill: ${(p) =>
      p.isActiveSort ? p.theme.color["Primary/Primary 60 Main"] : null};
  }
`;

export const HintWrapper = styled.div<any>`
  cursor: pointer;
  display: flex;
`;

export const ResizeHandle = styled.div<{
  onMouseDown: (e: React.MouseEvent) => void;
}>`
  position: absolute;
  top: 0;
  right: 0;
  width: 3px;
  cursor: col-resize;
  user-select: none;
  height: 100%;
  z-index: 1;
  background: transparent;
  &:hover {
    background: ${(p) => p.theme.color["Primary/Primary 60 Main"]};
  }
`;

export const ResizeLine = styled.div<any>`
  position: absolute;
  top: 0;
  width: 3px;
  background: ${(p) => p.theme.color["Primary/Primary 60 Main"]};
  z-index: 10;
  display: none;
  height: 100vh;
  pointer-events: none;
`;
