export const storage = {
  set: (key: string | undefined, data: any) => {
    if (!key) {
      return;
    }
    try {
      const jsonData = JSON.stringify(data);
      localStorage.setItem(key, jsonData);
    } catch (error) {
      console.error("Ошибка при сохранении в localStorage", error);
    }
  },

  get: <T>(key: string | undefined): T | null => {
    if (!key) {
      return null;
    }
    try {
      const jsonData = localStorage.getItem(key);
      if (!jsonData) return null;
      return JSON.parse(jsonData) as T;
    } catch (error) {
      console.error("Ошибка при загрузке из localStorage:", error);
      return null;
    }
  },
};
