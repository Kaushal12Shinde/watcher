interface Props{
    page: number,
    totalPages: number,
    setPage: (val:number) => void,
}

const Pagination:React.FC<Props> = ({page, totalPages, setPage}) =>{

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

    return(
        <>
            <div className="max-w-[400px] mx-auto flex items-center my-[40px] gap-[12px] justify-center">
                <button 
                    className={`bg-white py-[12px] px-[18px] text-[#000] text-18 text-center rounded-[6px] font-[550] border-0 ${page > 1 ? '' : 'bg-white/50 cursor-not-allowed'}`}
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
                    className={`bg-white py-[12px] px-[18px] text-[#000] text-18 text-center rounded-[6px] font-[550] border-0 ${page < totalPages  ? '' : 'bg-white/50 cursor-not-allowed'}`}
                    onClick={handleNext}
                    disabled={page >= totalPages}
                >
                    Next
                </button>
            </div>
        </>
    )
}

export default Pagination;