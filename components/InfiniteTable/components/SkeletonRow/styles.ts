import styled from "styled-components/macro";

export const TableRow = styled.div<{
  children: React.ReactNode;
  ref: (node: HTMLDivElement) => void;
}>`
  width: 100%;
`;
