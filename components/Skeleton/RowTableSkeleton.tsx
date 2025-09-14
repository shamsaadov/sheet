import * as S from "./styles";

import { Skeletons } from "@UI/Skeletons";
import { useGetSheetContext } from "@UI/Sheet/hooks/sheet";

type Props = {
  height: number;
};

export const RowTableSkeleton = ({ height }: Props) => {
  const {
    selection: { mode },
    columns: { list },
  } = useGetSheetContext();

  return (
    <S.RowWrapper>
      {mode && (
        <S.SkeletonWrapper key="checkbox" width="36px">
          <Skeletons.Skeleton height={height} width="100%" />
        </S.SkeletonWrapper>
      )}
      {list.map((column, index) =>
        column.visible ? (
          <S.SkeletonWrapper key={index} width={column.width}>
            <Skeletons.Skeleton height={height} width="100%" />
          </S.SkeletonWrapper>
        ) : null
      )}
    </S.RowWrapper>
  );
};
