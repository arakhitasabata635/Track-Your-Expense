import { useLocalStorage } from "./useLocalStorage";

const useFilter = (dataList , callBack) => {
  const [query, setQuery] = useLocalStorage("query","");
  
  
  const filterData = dataList.filter((data) => callBack(data).toLowerCase().includes(query));
 
  return [filterData, setQuery];
};

export default useFilter;
