import  { useEffect, useState } from 'react'
import axios from 'axios'
import "./Comments.css";

function Comments() {
    const [comments, setComments] = useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchComments= async()=>{
            try{
                const response=await axios.get("https://jsonplaceholder.typicode.com/comments");
                setComments(response.data);
            }catch(error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        };
        fetchComments();
    },[]);
    if(loading) return <p className="status">LoadingComments.......</p>;
    if(error) return <p className="status">{error}</p>;
  return (
    <div>
      <div className='comments-container'>
        <h1 className='title'>user comments</h1>

        <div className='comments-grid'>
            {
                comments.slice(0,20).map((comment)=>(
                    <div className='comment-card' key={comment.id}>
                        <h3 className='comment-name'>{comment.name}</h3>
                        <p className='comment-email'>{comment.email}</p>
                        <p className='comment-body'>{comment.body}</p>
                        </div>
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default Comments

