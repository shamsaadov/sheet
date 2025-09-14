import styled from "styled-components/macro";

export const TableHeaderWrapper = styled.div`
  display: flex;
  position: sticky;
  top: 0;
  z-index: 1;
`;

export const TableContentWrapper = styled.div``;

export const TableWrapper = styled.div<{
  children: React.ReactNode;
  noData?: boolean;
  ref: React.MutableRefObject<HTMLDivElement>;
}>`
  width: 100%;
  height: 100%;
  overflow: ${(p) => (p.noData ? "hidden" : "auto")};
  overflow-y: ${(p) => p.noData && "hidden"};
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
`;
