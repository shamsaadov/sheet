import styled from "styled-components/macro";

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const FluidContainer = styled.div`
  position: relative;
  flex-grow: 1;
`;

export const FluidContent = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 0px;
  bottom: 0px;
  right: 0;
  left: 0;
`;
