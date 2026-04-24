import { useEffect, useState } from 'react'
import "./AlbumFetch.css";

function AlbumFetch() {
    const [albums, setAlbums] = useState([]);
    const[loading,setLoading] = useState(true);
    const[error,setError]=useState("");

    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/albums")
        .then((res)=>{
            if(!res.ok){
                throw new Error("Network response was not ok");
            }
            return res.json();
        })
        .then((data)=>{
            setAlbums(data);
            setLoading(false);
        })
        .catch((err)=>{
            setError(err.message);
            setLoading(false);
        });
    },[]);

    if(loading) return <p className="status">LoadingAlbums.......</p>;
    if(error) return <p className="status">{error}</p>;

  return (
    <div>
      <div className="album-container">
        <h1 className='title'>🎵Album</h1>


        <div className="album-grid">
            {albums.slice(0,20).map((album)=>(
                <div className='album-card' key={album.id}>
                    <div className='album-id'>#{album.id}</div>
                    <h1 className='album-title'>{album.title}</h1>
                    <p className='album-user'>USER ID: {album.userId}</p>
                    </div>

            )
            )}
        </div>
      </div>
    </div>
  )
}

export default AlbumFetch
