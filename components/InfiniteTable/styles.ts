import styled from "styled-components/macro";

import { ROW_HEIGHT } from "@UI/Sheet/constants";

export const TableHeaderWrapper = styled.div`
  display: flex;
  position: sticky;
  top: 0;
  z-index: 1;
`;

export const TableContentWrapper = styled.div`
  height: calc(100% - ${ROW_HEIGHT}px);
  will-change: contents;
`;

export const SkeletonWrapper = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
`;

export const TableWrapper = styled.div<{
  children: React.ReactNode;
  ref: React.MutableRefObject<HTMLDivElement>;
}>`
  width: 100%;
  height: 100%;
  overflow: auto;
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
`;
