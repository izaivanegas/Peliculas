

export default function MovieCard({movie}){

    const imageUrl = "https://image.tmdb.org/t/p/w300"+ movie.poster_path

    return(
        <div>
          <img  width={230} src={movie.poster_path}
              
        </div>
    )
}