import{useState,useEffect} from "react";

function Component(){
    cost[count,setCount]=useState(0);
    function addCount(){
        return setCount((previousState)=>{
            previousState+1;
        }
        );
    }
    return(
        <>
        <p>Count:{count}</p>
        <button onClick={addCount}>Add</button>
        </>
    );
}
export default Component;