### Фильтрация

> Поле `sheetObject.filter`

Фильтрация позволяет сформировать список необходимых параметров для получения данных из API.
Компоненты фильтрации основаны на модуле `@UI/Form`.

```tsx
import { useEffect } from "react";
import { useSheet, Sheet } from '@UI/Sheet';
import { Fields } from '@UI/Form';

// Коллекция идентифиторов ключей для фильтров
const FILTER_KEYS = {
  userName: 'user',
};

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

// Дефолтные значения фильтров
const defaultFilter = {
  [FILTER_KEYS.userName]: 'Kostya',
};

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
    defaultFilter, // Передаем дефолтные значения фильтров
  });

  useEffect(() => {
     // Получение значения фильтров
     // Может быть использован для отправки на бекенд
    console.log(sheetObject.filter.model.getValues());
  }, []);

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      <Sheet.Filter.Container>
        {/* Кнопка экспорта таблицы.
            Подробнее с API компонента можно ознакомиться в файле:
            '@UI/Sheet/components/Filter/components/Action/components/Export/Export.tsx'
        */}
        <Sheet.Filter.Export
          url={`${hosts.capacityManagment.PREFIX}/download-admin-panel-actions`}
        />
        {/* Поле фильтра.
            Подробнее с API компонента можно ознакомиться в файле:
            '@UI/Sheet/components/Filter/components/FilterFields/FilterField.tsx'
        */}
        <Sheet.Filter.Field start={1} size={4} name={FILTER_KEYS.userName}>
          {/* В качестве контролов управления используются компоненты из модуля '@UI/Form' */}
          (field) => <Fields.TextInput dimension="s" label="Имя пользователя" {...field} />
        </Sheet.Filter.Field>
        {/* Чип для отображения введенного значения фильтра, когда блок фильтрации скрыт.
            Подробнее с API компонента можно ознакомиться в файле:
            '@UI/Sheet/components/Filter/components/Chip/Chip.tsx'
        */}
        <Sheet.Filter.Chip
          filterId={FILTER_KEYS.userName}
          label="Имя пользователя"
          transformValue={(value) => format.dateTime(value)}
        />
      </Sheet.Filter.Container>
      <Sheet.Table>
        {(row) => (
          <Sheet.Row>
            <Sheet.Cell columnId="user" />
          </Sheet.Row>
        )}
      </Sheet.Table>
    </Sheet.Wrapper>
  );
};
```
