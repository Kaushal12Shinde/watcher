"use client"
import InputField from "@/components/InputField";
import MovieCard from "@/components/MovieCard";
import MovieCardLoader from "@/components/MovieCardLoader";
import Pagination from "@/components/Pagination";
import { useEffect, useState } from "react";

interface Movies {
  [key: string]: any;
}
export default function Home() {

  const [search,setSearch] = useState<string>('harry');
  const [type,setType] = useState<string>('');
  const [movies,setMovies] = useState<Movies[]>([]);
  const [page,setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchMovies = async(search:string)=>{
    setLoading(true);

    let url = 'https://www.omdbapi.com/?apikey=b51920f6'
    let searchParam =  `&s=${encodeURIComponent(search)}`
    let typeParam = type.length > 0 ? `&type=${type}` : '';
    let pageParam = `&page=${page}` 
    let apiEndPoint = `${url}${searchParam}${typeParam}${pageParam}`

    try{
      const response = await fetch(apiEndPoint);
      console.log(response);
      const data = await response.json();
      console.log(data);
      if(data.Response==='True'){
        setMovies([...data.Search]);
        setTotalPages(data.totalResults);
      }
      else{
        setMovies([]);
      }
    }
    catch{
      setMovies([]);
    }
    finally{
      setLoading(false);
    } 
  }

  useEffect(()=>{
    const debounce = setTimeout(() => {
      fetchMovies(search);
    },500)

    return () => clearTimeout(debounce);
  },[search,type,page])

  
  return (
    <>
      <h1 className="text-[#fff] text-center mt-[50px]">Watcher</h1>
      <InputField search={search} setSearch={setSearch} setType={setType} type={type} />
      {
        loading ?(
          <>
            <div className="grid grid-cols-5 gap-y-[40px] gap-x-[18px] max-w-[1020px] mx-auto mt-[40px] blink">
              {Array.from({ length: 5 }).map((_, index) => (
                <MovieCardLoader key={index}/>
              ))}
            </div>
          </>
        ):(
          <>
          {
            movies.length > 0 && 
            <>
              <div className="grid grid-cols-5 gap-y-[40px] gap-x-[18px] max-w-[1020px] mx-auto mt-[40px]">
                { 
                  movies?.map((movie)=>
                    <MovieCard key={movie.imdbID} movie={movie}/>
                  )
                }
              </div>
              <Pagination page={page} totalPages={totalPages} setPage={setPage}/>
            </>
          } 
          </>
        )
      }
      
    </>
  );
}
