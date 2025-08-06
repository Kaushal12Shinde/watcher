import { FormEvent, useRef } from "react";

interface Props{
    search:string,
    setSearch: (val:string) => void,
}

const InputField:React.FC<Props>  = ({search, setSearch}) => {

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
        </div>
    </>
  );
}

export default InputField;