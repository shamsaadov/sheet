import styled from "styled-components/macro";

import { ActionListWrapper } from "../ActionList";
import { CellWrapper } from "../Cell/styles";
import { CellWrapper as InvisibleCellWrapper } from "../InvisibleCell/styles";

export const TableRow = styled.div<{
  children: React.ReactNode;
  onClick?: () => void;
  ref: React.RefObject<HTMLDivElement>;
  dataTestId?: string;
}>`
  width: 100%;

  & ${ActionListWrapper} .sheet_action {
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover
    ${CellWrapper},
    &:hover
    ${InvisibleCellWrapper},
    &:hover
    ${ActionListWrapper} {
    background: ${(p) => p.onClick && p.theme.color["Primary/Primary 10"]};
    cursor: ${(p) => (p.onClick ? "pointer" : "default")};
  }

  &:hover ${ActionListWrapper} .sheet_action {
    opacity: 1;
  }
  &:last-child .CheckboxCell {
    border-bottom: none !important;
  }

  &:last-child
    ${CellWrapper},
    &:last-child
    ${InvisibleCellWrapper},
    &:last-child
    ${ActionListWrapper} {
    border-bottom: none;
  }
`;

export const RowItems = styled.div`
  display: flex;
  align-items: stretch;
  width: 100%;
`;
