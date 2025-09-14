import React, { useMemo } from "react";
import { unstable_batchedUpdates } from "react-dom";

import { useGetSheetContext, STATES } from "../../hooks/sheet";

import * as S from "./styles";

type CheckboxHeaderCellProps = {
  disabled?: boolean;
  isHide?: boolean;
};

export const CheckboxHeaderCell: React.FC<CheckboxHeaderCellProps> = ({
  disabled,
  isHide,
}) => {
  const {
    selection: { list, select, unselect, mode, selectionId },
    state: { state },
    list: { data },
  } = useGetSheetContext();

  const handleChange = () => {
    unstable_batchedUpdates(() => {
      const selectFn = list.length > 0 ? unselect : select;
      data.forEach((row) => selectFn(row[selectionId]));
    });
  };

  const isIndeterminate = useMemo(
    () => list.length > 0 && list.length < data?.length,
    [list, data]
  );
  const isChecked = list.length > 0 && Boolean(mode);

  return useMemo(
    () =>
      mode === "multiply" ? (
        <S.CheckboxCell className="CheckboxCell">
          <S.CheckboxWrapper
            isHide={isHide}
            disabled={state === STATES.LOADING || disabled}
            onChange={handleChange}
            checked={isChecked}
            dimension="s"
            indeterminate={isIndeterminate}
          />
        </S.CheckboxCell>
      ) : null,
    [isIndeterminate, isChecked, state === STATES.LOADING]
  );
};
