import { useForm, DefaultValues, UseFormReturn } from "react-hook-form";
import { unstable_batchedUpdates } from "react-dom";

import { TIMESTAMP_TYPES, TimestampReturnType } from "./timestamp";
import { PaginationReturnType } from "./pagination";
import { ListReturnType } from "./list";
import { STATES, StateReturnType } from "./state";

import { useForm as useUiForm } from "@UI/Form/hooks/form";

export type FilterValues<FilterFields> = DefaultValues<FilterFields>;

export type FilterReturnType<FilterFields> = {
  model: UseFormReturn<FilterFields>;
  filterUIForm: {
    form: UseFormReturn<FilterFields>;
  };
  onChange: () => void;
};

/**
 * Хук для управления состоянием фильтрации
 *
 * @example
 * const timestamp = useTimestamp();
 * const defaultValues = { name: '', age: 0 };
 * const pagination = usePagination();
 *
 * const { model, onChange } = useFilter(timestamp, defaultValues, pagination);
 *
 * return (
 *   <form onChange={onChange}>
 *     <input {...model.register('name')} placeholder="Name" />
 *     <input {...model.register('age')} type="number" placeholder="Age" />
 *     <button type="submit">Apply Filters</button>
 *   </form>
 * );
 */

export const useFilter = <FilterFields, ListRow>(
  timestamp: TimestampReturnType,
  pagination: PaginationReturnType,
  list: ListReturnType<ListRow>,
  state: StateReturnType,
  defaultValues?: DefaultValues<FilterFields>
): FilterReturnType<FilterFields> => {
  const filter = useForm({ defaultValues });
  const filterUIForm = useUiForm<FilterFields, any>({ defaultValues });

  /** Событие при обновлении значений в фильтрах */
  const handleFilterUpdate = () => {
    unstable_batchedUpdates(() => {
      pagination.reset();
      pagination.setLast(false);
      list.set([]);
      state.setState(STATES.LOADING);
      timestamp.update(TIMESTAMP_TYPES.filter);
    });
  };

  return {
    model: filter,
    onChange: handleFilterUpdate,
    filterUIForm,
  };
};
