"use client"
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";

interface Movies {
  [key: string]: any;
}
export default function Home() {

  const [search,setSearch] = useState<string>('harry');
  const [movies,setMovies] = useState<Movies[]>([]);

  const fetchMovies = async(search:string)=>{
    const response = await fetch(`https://www.omdbapi.com/?apikey=b51920f6&s=${encodeURIComponent(search)}`);
    const data = await response.json();
    console.log(data);
    setMovies([...data.Search]);
  }

  useEffect(()=>{
    fetchMovies(search);
  },[search])

  return (
    <>
      <h1 className="text-[#fff] text-center mt-[50px]">Watcher</h1>
      <InputField search={search} setSearch={setSearch} />
      <div className="grid grid-cols-5 gap-y-[40px] gap-x-[12px] max-w-[960px] mx-auto mt-[40px]">
        { movies.length > 0 &&
          movies?.map((movie)=>
          <div key={movie.imdbID} className="max-w-[180px]">
            <img src={movie.Poster? `${movie.Poster}`:	`https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg`} className="aspect-[9/16] w-full object-cover rounded-[8px]" alt="" />
            <p className="text-[16px] font-[550] text-[#fff] m-[0px] mt-[4px]">{movie.Title}</p>
          </div>
          )
        }
      </div>
    </>
  );
}
