import React, { useState, Children, useMemo, ReactNode } from "react";
import { unstable_batchedUpdates } from "react-dom";
import {
  T as Typo,
  Button,
  IconButton,
  TextButton,
} from "@admiral-ds/react-ui";
import { ReactComponent as ChevronDownOutline } from "@admiral-ds/icons/build/system/ChevronDownOutline.svg";
import { ReactComponent as ChevronUpOutline } from "@admiral-ds/icons/build/system/ChevronUpOutline.svg";
import { ReactComponent as CloseOutline } from "@admiral-ds/icons/build/service/CloseOutline.svg";

import { useGetSheetContext } from "../../../../hooks/sheet";
import { Tools } from "../../../Tools";
import { FilterField } from "../FilterField";
import { Chip } from "../Chip";
import { Action, Export } from "../Action";
import { Title } from "../Title";

import * as S from "./styles";

import { Grid } from "@UI/Page";
import { Form } from "@UI/Form";

type Props = {
  children?: ReactNode;
  showTools?: boolean;
};

/** Компонент контейнер для фильтрации списка. Может быть использован в Sheet.Wrapeer */
export const Container: React.FC<Props> = ({ children, showTools = true }) => {
  const {
    filter: { model, onChange, filterUIForm },
    columns: { idsOfVisibleColumns },
    sort: { column: columnSort, direction: columnSortDirection },
  } = useGetSheetContext();
  const [isOpen, setOpen] = useState(false);

  const fields = [];
  const chips = [];
  const actions = [];
  let title: React.ReactNode = null;

  Children.forEach(children, (child) => {
    if (child && typeof child === "object" && "type" in child) {
      if (child.type === FilterField || child.type === Form.Field) {
        fields.push(child);
      } else if (child.type === Chip) {
        chips.push(child);
      } else if (child.type === Action || child.type === Export) {
        actions.push(child);
      } else if (child.type === Title) {
        title = child;
      }
    } else {
      child &&
        console.warn(
          "You are using an unsupported component into Filter.Container. You can only use Filter.Field/Chip/Action or Form.Field components."
        );
    }
  });

  const handleReset = () => {
    unstable_batchedUpdates(() => {
      filterUIForm.form.reset();
      model.reset();
      setOpen(false);
      onChange();
    });
  };

  const handleApply = () => {
    unstable_batchedUpdates(() => {
      const values = filterUIForm.form.getValues();
      for (const fieldId of Object.keys(values)) {
        // @ts-expect-error
        model.setValue(fieldId, values[fieldId]);
      }
      setOpen(false);
      onChange();
    });
  };

  return useMemo(
    () => (
      <Form.Container form={filterUIForm}>
        <div>
          <S.FilterHeaderWrapper>
            {title ? <S.TitleWrapper>{title}</S.TitleWrapper> : null}
            <S.ExpandWrapper>
              <S.TableToolsWrapper>
                {actions}
                {showTools && <Tools />}
              </S.TableToolsWrapper>
              {fields.length ? (
                <>
                  <S.Divider />
                  <S.StyledTextButton
                    appearance="secondary"
                    dimension="s"
                    icon={
                      isOpen ? <ChevronUpOutline /> : <ChevronDownOutline />
                    }
                    onClick={() => setOpen((v) => !v)}
                    text="Фильтры"
                    displayRight
                    data-test-id="filter_button"
                  />
                </>
              ) : null}
            </S.ExpandWrapper>
          </S.FilterHeaderWrapper>
          {isOpen ? (
            <S.FilterContentWrapper>
              <S.FilterTitleWrapper>
                <Typo font="Header/H6" color="Neutral/Neutral 90">
                  Фильтрация
                </Typo>
                <IconButton
                  dimension="s"
                  onClick={() => setOpen(false)}
                  data-test-id="filter_close_button"
                >
                  <CloseOutline />
                </IconButton>
              </S.FilterTitleWrapper>
              <Grid
                columnGap={24}
                rowGap={20}
                withoutAroundSpace
                alignItems="start"
              >
                {fields}
              </Grid>
              <S.FilterActionsWrapper>
                <Button
                  data-test-id="filter-show-result-button"
                  dimension="s"
                  onClick={handleApply}
                >
                  Показать результат
                </Button>
                <Button
                  appearance="secondary"
                  dimension="s"
                  onClick={handleReset}
                  data-test-id="filter-reset-button"
                >
                  Сбросить фильтры
                </Button>
              </S.FilterActionsWrapper>
            </S.FilterContentWrapper>
          ) : null}
          {!isOpen && chips.length > 0 ? (
            <S.ChipsWrapper>
              {chips}
              <S.ClearButtonChipsWrapper>
                <TextButton
                  data-test-id="clear-chips"
                  dimension="s"
                  text="Сбросить фильтры"
                  onClick={handleReset}
                />
              </S.ClearButtonChipsWrapper>
            </S.ChipsWrapper>
          ) : null}
        </div>
      </Form.Container>
    ),
    [isOpen, idsOfVisibleColumns, columnSort, columnSortDirection, actions]
  );
};
