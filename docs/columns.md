### Колонки

> Поле `sheetObject.columns`

Конфигурация колонок происходит посредством создания массива объектов с определенными свойствами:

```tsx
import { ColumnType, useSheet } from '@UI/Sheet';

// Best Practise: Выносить значения ключей в отдельную константу
const COLUMN_KEYS = {
  userId: 'user',
};

// ColumnType тип содержащий поля колонки
// Со всеми доступными свойствами можно ознакомиться в исходном коде ColumnType
const defaultColumns: ColumnType[] = [
  {
    id: COLUMN_KEYS.userId,
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns, // <-- Ссылка должна быть постоянной, тк свойство является отслеживаемым
    defaultList: [],
  });

  console.log(sheetObject.columns.list); // <-- Список колонок

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      <Sheet.Table>
        {(row) => (
          <Sheet.Row>
            <Sheet.Cell columnId={COLUMN_KEYS.userId} />
            {/*                   ^ Указываем значение id из defaultColumns */}
          </Sheet.Row>
        )}
      </Sheet.Table>
    </Sheet.Wrapper>
  );
};
```

#### Управление видимостью колонки

Колонки могут быть видимые и невидимые, это регулируется дефолтным флагом visible.

Возможно управлять видимостью колонок посредством предоставляемого API:

```tsx
import { ColumnType, useSheet } from '@UI/Sheet';

const COLUMN_KEYS = {
  userId: 'user',
};

const defaultColumns: ColumnType[] = [
  {
    id: COLUMN_KEYS.userId,
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList: [],
  });

  console.log(sheetObject.columns.idsOfVisibleColumns); // <-- Идентификаторы видимых колонок

  // Обработчик можен быть передан в событие клика и др.
  const handleChangeVisibility = () => {
    sheetObject.columns.onChangeVisibility(COLUMN_KEYS.userId, false);
    //                                     ^ Установки видимости колонки 'user' в false
  };

  return null;
};
```

В большистве ситуаций ручное управление видимостью колонок не требуется, так как реализован компонент `Tools`, который имеет UI, который позволяет управлять видимостью колонок пользователю. Данный компонент рендерится в компоненте `FilterContainer`.

#### Динамические колонки

В некоторых кейсах состав колонок является динамическим и может формироваться по пользовательскому сцеранию взаимодействия с UI.

```tsx
import { useState } from 'react';
import { ColumnType, useSheet } from '@UI/Sheet';

const COLUMN_KEYS = {
  userId: 'user',
  age: 'user_age'
};

const defaultColumns: ColumnType[] = [
  {
    id: COLUMN_KEYS.userId,
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const Plans = () => {
  const [columns, setColumns] = useState<ColumnType[]>(defaultColumns); // Создаем состояние колонок

  const sheetObject = useSheet({
    defaultColumns: columns, // Свойство defaultColumns является отслеживаемым и обновиться вместе с columns
    defaultList: [],
  });

  // Обновляем состояние колонок, вместе с ним обновиться и sheetObject
  // Обработчик может быть передан в событие onClick и др.
  const handleAddColumn = () => {
    setColumns({
      ...columns,
      {
        id: COLUMN_KEYS.age,
        name: 'Возраст пользователя',
        visible: true,
        width: '10%'
      }
    })
  }

  return null;
};
```
