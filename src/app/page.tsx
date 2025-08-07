"use client"
import InputField from "@/components/InputField";
import MovieCard from "@/components/MovieCard";
import MovieCardLoader from "@/components/MovieCardLoader";
import Pagination from "@/components/Pagination";
import { useEffect, useState } from "react";

interface Movies {
  [key: string]: any;
}

interface MovieDetails {
  [key: string]: any;
}

export default function Home() {

  const [search,setSearch] = useState<string>('harry');
  const [type,setType] = useState<string>('');
  const [movies,setMovies] = useState<Movies[]>([]);
  const [page,setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [details, setDetails] = useState<MovieDetails|null>(null);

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


  const handleMovieDetails = async (id:string)=>{
    const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=b51920f6`);
    const data = await response.json();
    console.log(data);
    setDetails(data);
  }

  const handleClose =()=>{
    setDetails(null);
  }
  
  return (
    <>
      <main className="relative min-h-screen container">
        <h1 className="text-[#fff] text-center pt-[30px] md:pt-[50px] text-[24px] md:text-[34px] font-bold">Watcher</h1>
        <InputField search={search} setSearch={setSearch} setType={setType} type={type} />
        {
          loading ?(
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-[40px] gap-x-[18px] max-w-[1020px] mx-auto mt-[30px] md:mt-[40px] blink">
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
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-[40px] gap-x-[18px] max-w-[1020px] mx-auto mt-[30px] md:mt-[40px]">
                  { 
                    movies?.map((movie)=>
                      <MovieCard onClick={()=>handleMovieDetails(movie.imdbID)} key={movie.imdbID} movie={movie}/>
                    )
                  }
                </div>
                <Pagination page={page} totalPages={totalPages} setPage={setPage}/>
              </>
            } 
            </>
          )
        }

      </main>
        {details && (
          <div className="flex items-center justify-center" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#000', zIndex: 9999 }}
          onClick={handleClose}
          >
            <div className="flex flex-col md:flex-row gap-[20px] p-[20px] bg-[#1e1e1e] rounded-[12px] max-w-[700px] w-full mx-[20px]"
            onClick={(e) => e.stopPropagation()}
            >
              <img src={details?.Poster} className="rounded-[6px] w-[140px] md:w-[200px]" alt={details?.Title} />
              <div className="text-white">
                <h2 className="text-[#fff] text-[18px] md:text-[22px] font-semibold mb-1">{details?.Title}</h2>
                <p className="text-[#fff] mb-1">Genre: {details?.Genre}</p>
                <p className="text-[#fff] mb-1">Year: {details?.Year}</p>
                <p className="text-[#fff] mb-1">Rating: {details?.imdbRating}</p>
                <p className="text-[#fff] mt-2">{details?.Plot}</p>
                <button
                  onClick={handleClose}
                  className="mt-4 bg-[#dd3544] text-[#fff] font-[550] py-[8px] px-[18px] rounded-[6px] border-0"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      
    </>
  );
}
