"use client"
import InputField from "@/components/InputField";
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

  const handleNext = () =>{
    if(page < totalPages){
      setPage(page+1);
    }
  }

  const handlePrev = () =>{
    if(page>0){
      setPage(page-1);
    }
  }

  return (
    <>
      <h1 className="text-[#fff] text-center mt-[50px]">Watcher</h1>
      <InputField search={search} setSearch={setSearch} setType={setType} type={type} />
      {
        loading ?(
          <>
            <div className="grid grid-cols-5 gap-y-[40px] gap-x-[18px] max-w-[1020px] mx-auto mt-[40px] blink">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="max-w-[180px] flex flex-col gap-[6px]">
                  <div className="w-full aspect-[9/16] bg-[#fff]/20 rounded-[6px]"></div>
                  <div className="w-[94%] h-[18px] bg-[#fff]/30 rounded-[6px]"></div>
                  <div className="w-[70%] h-[18px] bg-[#fff]/20 rounded-[6px]"></div>
                </div>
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
                    <div key={movie.imdbID} className="max-w-[180px]">
                      <img src={movie.Poster? `${movie.Poster}`:	`https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg`} className="aspect-[9/16] w-full object-cover rounded-[8px]" alt="" />
                      <p className="text-[16px] font-[550] text-[#fff] m-[0px] mt-[4px]">{movie.Title}</p>
                    </div>
                  )
                }
              </div>
              <div className="max-w-[400px] mx-auto flex items-center my-[40px] gap-[12px] justify-center">
                <button 
                  className={`py-[12px] px-[18px] text-[#000] text-18 text-center rounded-[6px] font-[550] border-0 ${page > 1 ? '' : 'cursor-not-allowed'}`}
                  onClick={handlePrev}
                  disabled={page <= 1}
                >
                  Prev
                </button>
                <button 
                  className="py-[12px] px-[18px] bg-[#fff] text-[#000] text-18 text-center rounded-[6px] font-[550] border-0">
                  {page}
                </button>
                <button 
                  className={`py-[12px] px-[18px] text-[#000] text-18 text-center rounded-[6px] font-[550] border-0 ${page < totalPages  ? '' : 'cursor-not-allowed'}`}
                  onClick={handleNext}
                  disabled={page >= totalPages}
                >
                  Next
                </button>
              </div>
            </>
          } 
          </>
        )
      }
      
    </>
  );
}
