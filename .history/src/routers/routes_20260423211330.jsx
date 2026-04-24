import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import LandingPage from '../pages/LandingPage'

export  function MyRoutes(){
    
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />   
                <Route path="/movie/:id" element={<MovieDetails />} />                             
            </Routes>
        </Router>
    );

}