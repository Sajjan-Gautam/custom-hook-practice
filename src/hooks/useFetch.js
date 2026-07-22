import { useEffect, useState } from "react";
function useFetch(url)
{
const [data,setData]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(null);
  const fetchData=async ()=>{
    setLoading(true);
    setError(null);
    setData(null);
    try{
      const res=await fetch(url);
      if(!res.ok)
      {
        throw new Error("API FAILED WITH " +res.status);
      }
      const result=await res.json();
      setData(result);
    } catch (err) {
  setError(err.message);
}
    finally{
      setLoading(false);
    }
  }
  return {data,loading,error,fetchData}
}
export default useFetch;