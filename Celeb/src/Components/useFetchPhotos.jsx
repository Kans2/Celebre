import { useState, useEffect } from "react";

export default function useFetchPhotos(uri) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function getData() {
    try {
      setLoading(true);
      const res = await fetch(uri);
      if (!res.ok) {
          setErr('Error !');
          console.log(res.status);
      }
      const data = await res.json();
      console.log(data);
      setPhotos(data);
    } catch (err) {
      setErr("Error!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, [uri]);

  return { photos, loading, err };
}
