import { hosts } from "@shared/configurations/hosts";

const createDownloadLink = (blob: Blob, name: string) => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
};

type Params = {
  url: string;
  body?: BodyInit;
  handleDownloadError: (message: string) => void;
};

export const downloadFile = ({ url, body, handleDownloadError }: Params) =>
  fetch(`${hosts.capacityManagment.http}${url}`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        const name =
          decodeURI(
            response.headers.get("Content-Disposition")?.split("''")[1]
          ) || "untitled";

        return response.blob().then((blob) => {
          return {
            name,
            blob,
          };
        });
      }
      throw new Error(
        `Не удалось скачать файл${
          response.status === 403 ? ", недостаточно прав" : ""
        }`
      );
    })
    .then(({ name, blob }) => createDownloadLink(blob, name))
    .catch((e) => {
      handleDownloadError(e.message);
      console.error(e);
    });
