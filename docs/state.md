### Состояние

> Поле `sheetObject.state`

Список имеет состояние отвечающее за то загружен ли список или нет, это состояние влияет на отображение UI таблицы.

useSheet имеет состояния:

- `inited` - Список инициализирован и отображается. Дефолтное состояние.
- `loading` - Список загружается, отображается skeleton заглушка
- `loaded` - Список загружен,

```tsx
import { useEffect } from 'react';
// Набор значений для поля state, содержится в коллекции STATES
import { useSheet, Sheet, STATES } from '@UI/Sheet';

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
    defaultState: STATES.LOADING,
  });

  useEffect(() => {
    // Возможно установить другое состояние,
    // например когда список загружен с бекенда
    sheetObject.state.setState(STATES.LOADED);
  }, []);

  return (
    <>
      <Sheet.Wrapper sheet={sheetObject}>
        <Sheet.Table>
          {(row) => (
            <Sheet.Row>
              <Sheet.Cell columnId="user" />
            </Sheet.Row>
          )}
        </Sheet.Table>
      </Sheet.Wrapper>
    </>
  );
};
```
