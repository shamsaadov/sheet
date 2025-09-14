### Редактируемая таблица

> Компонент `Sheet.EditableCell`

В некоторых пользовательских сценариях форма представлена в виде редактируемой таблицы.
Редактируемая таблица тесно связана с модулем `@UI/Form`:

```tsx
import { useForm, Form } from '@UI/Form';

// Для начала создания редактируемой таблицы
// требуется создать форму.
const Form = () => {
  const formObject = useForm({});

  return (
    <Form.Container form={formObject}>
      {/* Внутри формы, можно использовать таблицу */}
      <EditableTable />
    </Form.Container>
  );
};
```

Далее мы можем реализовать редактируемую таблицу:

```tsx
import { useGetFormContext } from '@UI/Form';
import { useSheet, Sheet, useHandlers, ColumnType } from '@UI/Sheet';

const COLUMS: ColumnType[] = [
  {
    id: COLUMNS_KEYS.NAME,
    name: 'Имя',
    sortable: false,
    visible: true,
    width: '50%',
  },
  {
    id: COLUMNS_KEYS.SURNAME,
    name: 'Фамилия',
    sortable: false,
    visible: true,
    width: '50%',
  },
];

const EditableTable = () => {
  const formObject = useGetFormContext();

  const sheetObject = useSheet({
    defaultColumns: COLUMS,
    defaultList: formObject.form.getValues().users,
  });

  const { onSync, onAppend } = useHandlers(sheetObject);

  useEffect(() => {
    // ВАЖНО:
    // Данный обработчик необходим для синхронизации данных между формой
    // и таблицей, тк каждый из модулей имеет свое внутреннее состояние.
    const unsubscribe = onSync(formObject.form, FIELDS_KEYS.USERS);
    return () => unsubscribe();
  }, []);

  return (
    <>
      <Sheet.Wrapper sheet={sheetObject}>
        <Sheet.Table>
          {(_, index) => (
            <Sheet.Row key={index}>
              {/* Если требуется создать редактируемую ячейку,
                  то следуется испльзовать компонент Sheet.EditableCell
              */}
              <Sheet.EditableCell columnId={COLUMNS_KEYS.NAME}>
                <Form.Field
                  {/* Указываем полный путь до поля в форме */}
                  fieldId={`${FIELDS_KEYS.USERS}.${index}.${COLUMNS_KEYS.NAME}`}
                >
                  {(field) => (
                    <Fields.TextInput
                      {...field}
                      errorMode="inline"
                    />
                  )}
                </Form.Field>
              </Sheet.EditableCell>
              <Sheet.EditableCell columnId={COLUMNS_KEYS.SURNAME}>
                <Form.Field
                  fieldId={`${FIELDS_KEYS.USERS}.${index}.${COLUMNS_KEYS.SURNAME}`}
                >
                  {(field) => <Fields.TextInput {...field} />}
                </Form.Field>
              </Sheet.EditableCell>
            </Sheet.Row>
          )}
        </Sheet.Table>
      </Sheet.Wrapper>
      <Button
        dimension="s"
        appearance="secondary"
        {/* Используем один из обработчиков,
            чтобы добавить новую строку в таблицу
        */}
        onClick={() => onAppend(formObject.form, {})}
      >
        Добавить пользователя
      </Button>
    </>
  );
};
```
