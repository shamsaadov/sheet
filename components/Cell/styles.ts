import styled from "styled-components/macro";
import { ReactNode, RefObject } from "react";

import { ActionListWrapper } from "../ActionList/styles";

import { ROW_HEIGHT } from "@UI/Sheet/constants";

type CellWrapperProps = {
  width?: string;
  children?: ReactNode;
  ref?: RefObject<HTMLDivElement>;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  background?: string;
  border?: string;
  padding?: string;
};

type CellContentProps = {
  children?: ReactNode;
  ref?: RefObject<HTMLDivElement>;
};

export const CellWrapper = styled.div<CellWrapperProps>`
  height: ${ROW_HEIGHT}px;
  width: ${({ width }) => width};
  flex-shrink: 0;
  padding: ${({ padding }) => (padding ? padding : "0px 10px")};
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  display: flex;
  align-items: center;
  background: ${({ background }) => background};
  border: ${({ border }) => border};

  &:has(+ ${ActionListWrapper}) {
    width: ${({ width }) => `calc(${width} - 44px)`};
  }
`;

export const CellContent = styled.div<CellContentProps>`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const ErrorContent = styled.div<CellContentProps>`
  width: 100%;
  height: 100%;
  padding: 0 6px;
  display: flex;
  gap: 5px;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ff5c22;
  border-radius: 12px;
`;

export const ErrorContentWrapper = styled.div<{
  children: React.ReactNode;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}>`
  height: 100%;
  width: calc(100% - 25px);
  display: flex;
  align-items: center;
`;
