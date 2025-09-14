import { useMemo } from "react";
import { Checkbox, RadioButton } from "@admiral-ds/react-ui";

import { useGetSheetContext, STATES } from "../../hooks/sheet";
import { useRowIndex } from "../../components/Row/context";

import * as S from "./styles";

export const CheckboxCell = () => {
  const {
    selection: {
      list,
      select,
      unselect,
      mode,
      disabled: disabledIds,
      selectionId,
    },
    state: { state },
    list: { data },
  } = useGetSheetContext();
  const rowIndex = useRowIndex();

  const rowSelectionValue = data?.[rowIndex]?.[selectionId];

  const isChecked = useMemo(
    () => list.includes(rowSelectionValue) && Boolean(mode),
    [list, mode, rowSelectionValue]
  );

  const isDisabled = useMemo(
    () => disabledIds.includes(rowSelectionValue) && Boolean(mode),
    [rowSelectionValue, disabledIds, mode]
  );

  const handleChange = () => {
    if (isChecked) {
      unselect(rowSelectionValue);
    } else {
      select(rowSelectionValue);
    }
  };

  return (
    <S.CheckboxCell className="CheckboxCell">
      {mode === "multiply" ? (
        <Checkbox
          disabled={state === STATES.LOADING || isDisabled}
          onChange={handleChange}
          checked={isChecked}
          dimension="s"
        />
      ) : (
        <RadioButton
          disabled={state === STATES.LOADING || isDisabled}
          onChange={handleChange}
          checked={isChecked}
          dimension="s"
        />
      )}
    </S.CheckboxCell>
  );
};
