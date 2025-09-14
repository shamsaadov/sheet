import { IconButton } from "@admiral-ds/react-ui";
import { SystemDownloadOutline } from "@admiral-ds/icons";
import { useToaster } from "@sfera/contexts";

import { downloadFile } from "./utils";

type Props = {
  /** Путь по которому необходимо скачать файл */
  url: string;
  /** Список параметров */
  getParams: () => any;
};

/** Компонент действия экспорта в разделе фильтров.  Может быть использован внутри Sheet.Filter.Container   */
export const Export: React.FC<Props> = ({ url, getParams }) => {
  const { add, remove } = useToaster();

  const handleDownloadError = (message: string) => {
    const toastId = `downloadError${Date.now()}}`;
    add({
      id: toastId,
      type: "error",
      header: message,
      onClose: () => remove(toastId),
    });
  };

  const handleDownload = () =>
    downloadFile({
      url: url,
      body: getParams(),
      handleDownloadError,
    });

  return (
    <IconButton
      dimension="s"
      onClick={handleDownload}
      data-test-id="filter-export-button"
    >
      <SystemDownloadOutline />
    </IconButton>
  );
};
