import axios from "axios";
import React, { useEffect, useState } from "react";


export const Movie = () => {
    const API = "https://newsdata.io/api/1/latest?apikey=pub_359eb21db4704a708a675c8db56cebbd&country=us&prioritydomain=top";
    const [movie, setMovie] = useState(null);


    const getMoviedata = async () => {
        try {
            const res = await axios.get(API);
            setMovie(res.data);
        } catch (error) {
            console.error("Error fetching movie data:", error);
        }
    };


    useEffect(() => {
        getMoviedata();
    }, []);


    return (
        <div>
            <h1>Movie</h1>
            <pre>{JSON.stringify(movie, null, 2)}</pre>
        </div>
    );
};