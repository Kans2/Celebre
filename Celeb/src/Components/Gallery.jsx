import React, { useEffect, useReducer, useState, useMemo, useCallback } from "react";
import { FaHeart } from "react-icons/fa";
import useFetchPhotos from "./useFetchPhotos.jsx";


function reducerFn(state, action) {
  switch (action.type) {
    case "add_to_favorites":
      const exists = state.favorites.find(
        (item) => item.id === action.payload.id
      );

      if (exists) {
        return {
          ...state,
          favorites: state.favorites.filter(
            (item) => item.id !== action.payload.id
          ),
        };
      } else {
        return {
          ...state,
          favorites: [...state.favorites, action.payload],
        };
      }

    default:
      return state;
  }
}

export default function Gallery() {

  const [text, setText] = useState("");

  const { photos, loading, err } = useFetchPhotos("https://picsum.photos/v2/list?limit=30");


  const [state, dispatch] = useReducer(reducerFn, {
    favorites: JSON.parse(localStorage.getItem("fav") || "[]"),
  });

  const filterbyauthorname = useMemo(() => {
    return photos.filter((item) =>
      item.author.toLowerCase().includes(text.toLowerCase())
    );
  }, [photos, text]);

  const addTofavourites = useCallback((photo) => {
    dispatch({ type: "add_to_favorites", payload: photo });
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("fav", JSON.stringify(state.favorites));
  }, [state.favorites]);



  if (loading) return <h2>Loading photos...</h2>;
  if (err) return <h2>{err}</h2>;

  return (
    <>
      <div className="w-full h-full p-[30px] flex items-center justify-end">
        <input
          type="text"
          value={text}
          placeholder="Search by author..."
          className="p-[10px] border-2 border-black"
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="photo-grid">
        {filterbyauthorname.map((item) => {
          const isFavorite = state.favorites.some(
            (fav) => fav.id === item.id
          );

          return (
            <div
              key={item.id}
              className="w-full h-full flex items-center justify-center"
            >
              <div className="w-[300px] h-[300px] border-2 border-black m-[10px]">
                <div className="flex items-center justify-center">
                  <img
                    src={item.download_url}
                    width={200}
                    height={200}
                    alt="photo"
                  />
                </div>

                <ul>
                  <li className="p-[20px]">
                    <div className="flex items-center justify-between">
                      <p>{item.author}</p>
                      <button onClick={() => addTofavourites(item)} className="cursor-pointer">
                        <FaHeart
                          size={24}
                          color={isFavorite ? "red" : "black"}
                        />
                      </button>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}