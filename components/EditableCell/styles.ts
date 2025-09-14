import styled from "styled-components/macro";
import { ReactNode } from "react";

import * as S from "../Row/styles";
import { ActionListWrapper } from "../ActionList/styles";

import { ROW_HEIGHT } from "@UI/Sheet/constants";

type CellWrapperProps = {
  width: string;
  children?: ReactNode;
};

export const CellWrapper = styled.div<CellWrapperProps>`
  height: ${ROW_HEIGHT}px;
  width: ${({ width }) => width};
  flex-shrink: 0;
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};

  &:has(+ ${ActionListWrapper}) {
    width: ${({ width }) => `calc(${width} - 44px)`};
  }

  ${S.TableRow}:last-child & {
    border-bottom: none;
  }

  .form-field-input,
  .form-field-input > div,
  .form-field-input > div > div,
  .form-field-select,
  .form-field-select > div,
  .form-field-select > div > div,
  .form-field-number,
  .form-field-number > div,
  .form-field-number > div > div,
  .form-field-date,
  .form-field-date > div,
  .form-field-date > div > div {
    height: 100%;
  }

  .form-field-select > div > div {
    display: flex;
    align-items: center;
  }

  .form-field-input input,
  .form-field-select select,
  .form-field-number input,
  .form-field-date input + div,
  .form-field-date input {
    background-color: transparent !important;
  }

  .form-field-input:not([data-status="error"]) input + div,
  .form-field-select:not([data-focus-within]):not([data-status="error"])
    select
    + div,
  .form-field-number:not([data-focus-within]):not([data-status="error"])
    input
    + div,
  .form-field-date:not([data-focus-within]):not([data-status="error"])
    input
    + div {
    border: none !important;
  }

  .form-field-select > div > div:first-child,
  .form-field-number > div > div:first-child {
    background: none;
  }
`;
