interface Props {
    movie: {
      [key: string]: any;
    };
    onClick: () => void;
}


const MovieCard:React.FC<Props> = ({movie,onClick}) =>{
    return(
            <div className="max-w-[180px]" onClick={onClick}>
                <img src={movie.Poster} className="aspect-[9/16] w-full object-cover rounded-lg overflow-hidden" alt="" />
                <p className="text-[16px] font-[550] text-[#fff] m-[0px] mt-[4px]">{movie.Title}</p>
            </div>
    )
}

export default MovieCard;