import placeholder from "../img/cine-logo.png"


export default function getMovieImage(path, width){
 


    return path?`https://image.tmdb.org/t/p/w${width}${path}`:placeholder


}