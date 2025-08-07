import { FormEvent, useRef } from "react";

interface Props{
    search:string,
    setSearch: (val:string) => void,
    type:string,
    setType: (val:string) => void,
}

const InputField:React.FC<Props>  = ({search, setSearch, type, setType}) => {

    const handleSearch = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setSearch(e.target.value);
    }

    return (
    <>
       <div className="flex gap-4 mb-6 max-w-[600px] mx-auto rounded-[999px] border p-[4px] mt-[30px] border-[#fff]/50 overflow-hidden">
            <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search movies..."
                className="px-[20px] py-[12px] w-full text-[20px] text-[#fff] tracking-[0.4px]"
            />
            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-[35%] md:w-[25%] border px-[16px] py-[12px] rounded-tr-[999px] rounded-br-[999px]"
            >
                <option value="">All</option>
                <option value="movie">Movie</option>
                <option value="series">Series</option>
            </select>
        </div>
    </>
  );
}

export default InputField;