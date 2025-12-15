import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [data, setData] = useState(initialValue);

  const existingData = JSON.parse(localStorage.getItem(key));

  useEffect(() => {
    if (existingData) {
      setData(existingData);
    } else {
      localStorage.setItem(key, JSON.stringify(initialValue));
    }
  }, []);

  const updateLocalStorage = (wantToUpdate) => {
    if (typeof wantToUpdate === "function") {
      localStorage.setItem(key, JSON.stringify(wantToUpdate(data)));
    } else {
      localStorage.setItem(key, JSON.stringify(wantToUpdate));
    }
    setData(wantToUpdate);
  };
  return [data, updateLocalStorage];
}
