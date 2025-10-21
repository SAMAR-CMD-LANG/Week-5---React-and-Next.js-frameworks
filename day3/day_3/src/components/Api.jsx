import {useEffect,useState} from "react";
import '../App.css';

function Api(){
    const[posts,setPosts]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        async function fetchData(){
            try{
                setLoading(true);
                setError(null);
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");
                if(!response.ok){
                    throw new error ("HTTP Error Occured!");
                }
                const data=await response.json();

                setPosts(data);
                console.log(data);

            }
            catch(err){
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchData();
    },[]);
    if(loading){
        return(
            <>
            <h1 className="loader">JSON API FETCH</h1>
            <h1 className="loader">Loading Data...</h1>
            </>
        );
    }
    if(error){
        return(
            <>
            <h1 className="loader">JSON API FETCH</h1>
            <div className="error">
            <h2>Failed to load posts!</h2>
            <p>{error}</p>
            </div>
            </>
        );
    }
    return(
        <>
        <h1 className="loader">JSON API FETCH</h1>
        <ul className="post-container">
            {posts.map((post)=>{
                return <li key={post.id} className="content"><b>{post.title}</b><br /><p>{post.body}</p></li>
            })}
        </ul>


        </>
    );

}
export default Api;