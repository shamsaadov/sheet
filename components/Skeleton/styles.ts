import styled from "styled-components/macro";

export const SkeletonWrapper = styled.div<{
  width?: string;
  children?: React.ReactNode;
}>`
  padding: 10px 8px;
  width: ${(props) => props.width};
  flex-shrink: 0;
`;

export const Wrapper = styled.div<{
  ref: React.ForwardedRef<HTMLDivElement>;
  children: React.ReactNode;
}>`
  width: 100%;
`;

export const RowWrapper = styled.div`
  display: flex;
`;
