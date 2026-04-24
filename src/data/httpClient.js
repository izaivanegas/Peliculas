const  API = "https://api.themoviedb.org/3"
const API_KEY = "c8f6503a335eeab1fcbdf2e27e4ec691"

export function get(path){        
    return fetch(`${API}${path}?api_key=${API_KEY}`, {        
        headers:{
            "Content-Type":"application/json;charset=utf-8"
        }
    }).then((result)=>result.json());
}