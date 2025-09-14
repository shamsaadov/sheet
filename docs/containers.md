### Контейнеры

> Компоненты `Sheet.Table Sheet.InfiniteTable Sheet.AnyContainer`

Контейнеры позволяют управлять UI отображением таблицы.
Всего есть 3 вида контейнеров:

- `Sheet.Table` - Контейнер таблицы.
- `Sheet.InfiniteTable` - Контейнер таблицы с бесконечной подгрузкой элементов.
- `Sheet.AnyContainer` - Контейнер для произвольного отображения, когда данные необходимо отобразить не ввиде таблицы, а например списка или графика.

#### Контейнер таблицы

Используется тогда, когда вся таблица полностью загружена и требуется табличное представление.

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
  });

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      {/* Контейнер таблицы */}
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

#### Контейнер таблицы с бесконечной подгрузкой

Используется тогда, когда загружается часть таблицы и с помощью бесконечной подгрузки загружаются остальные строки таблицы и требуется табличное представление данных.

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
  });

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      {/* Контейнер таблицы с бесконечной подгрузкой */}
      <Sheet.InfiniteTable>
        {(row) => (
          <Sheet.Row>
            <Sheet.Cell columnId="user" />
          </Sheet.Row>
        )}
      </Sheet.InfiniteTable>
    </Sheet.Wrapper>
  );
};
```

#### Контейнер с произвольным содержимым

Используется тогда, когда требуется вся обвязка модуля `Sheet`, например фильтрация и пагинация, но отображение данных происходит не в табличном виде, а например в виде графика или списка.

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
  });

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      {/* Контейнер таблицы с произвольным содержимым */}
      <Sheet.AnyContainer>
        {sheetObject.list.data.map((item) => (
          <li>{item.name}</li>
        ))}
      </Sheet.AnyContainer>
    </Sheet.Wrapper>
  );
};
```
