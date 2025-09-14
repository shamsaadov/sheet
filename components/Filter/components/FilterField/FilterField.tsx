import { Col, ColSize } from "@UI/Page";

type Props = {
  /** Начало позиционирования поля по 12 колоночной сетке */
  start: ColSize;
  /** Окончания позиционирования поля по 12 колоночной сетке */
  size: ColSize;
  children: React.ReactNode;
};

/** Layout для поля фильтра. Может быть использован внутри Sheet.Filter.Container  */
export const FilterField = ({ start, size, children }: Props) => (
  <Col start={start} size={size}>
    {children}
  </Col>
);
