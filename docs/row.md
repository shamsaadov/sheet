### Конфигурация строки

> Компоненты `Sheet.Actions.Remove Sheet.Actions.Action Sheet.Row`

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
      <Sheet.Table>
        {(row) => (
          {/* При передаче onClick строке, она становится интерактивной в UI */}
          <Sheet.Row onClick={() => console.log('ROW CLICK')}>
            <Sheet.Cell columnId="user" />
            {/* Существует возможность указывать экшены для строки */}
            <Sheet.ActionList>
              {/*
                Пример для экшена удаления строки.
                Со всем компонентами можно ознакомиться в директории:
                `@UI/Sheet/components/Action/index.ts`
              */}
              <Sheet.Actions.Remove
                title="Удаление связанного события"
                onSuccess={() => console.log('DELETING')}
              />
            </Sheet.ActionList>
          </Sheet.Row>
        )}
      </Sheet.Table>
    </Sheet.Wrapper>
  );
};
```
