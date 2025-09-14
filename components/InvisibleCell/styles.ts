import styled from "styled-components/macro";

import { ActionListWrapper } from "../ActionList/styles";

import { ROW_HEIGHT } from "@UI/Sheet/constants";

type CellWrapperProps = {
  width?: string;
};

export const CellWrapper = styled.div<CellWrapperProps>`
  height: ${ROW_HEIGHT}px;
  width: ${({ width }) => width};
  flex-shrink: 0;
  padding: 0px 10px;
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  display: flex;
  align-items: center;

  &:has(+ ${ActionListWrapper}) {
    width: ${({ width }) => `calc(${width} - 44px)`};
  }
`;
