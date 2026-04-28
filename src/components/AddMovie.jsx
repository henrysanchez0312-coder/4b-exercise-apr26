import React, { useContext, useState } from "react";
import WatchListContext from "../context/WatchListContext";
import { useNavigate } from "react-router";

const AddMovie = () => {

    // lets make an object
    const [formData, setFormData] = useState({ title: "", genre: "", year: "" });

    // This will allow to use the context
    const { addMovie } = useContext(WatchListContext);

    // this will take you back to watchList
    const navigate = useNavigate();

    // because we are working with a form we use handleChange
    const handleChange = (e) => {
      const { name, value } = e.target;
  
      const updatedFormData = {
        ...formData,
        [name]: value,
      };
        // set the formData to the update formData
        setFormData(updatedFormData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();


        // create a new movie and add it to the list, with an object
        const newMovie = {
          ...formData,
          id: Date.now(),
          watched: false
      }
        // then add the new movie
        addMovie(newMovie);

    navigate("/watchlist")
  };
    

  return (
    <>
      <h2>Please add a movie!</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div>
          <label>Genre: </label>
          <input
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div>
          <label>Year: </label>
          <input
            name="year"
            value={formData.year}
            onChange={handleChange}
            type="text"
          />
        </div>
        <button>Add Movie</button>
      </form>
    </>
  );
};

export default AddMovie;

