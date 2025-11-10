import { useContext } from "react";
import { store } from "../context/Store";

const Contact = () => {
    const ConData = useContext(store);
    return (
        <>
        <h1>Contact component</h1>
        <h1>Count Contact: {ConData.count}</h1>
        <button onClick={()=>ConData.setCount(ConData.count + 2)}>Increment</button>
        </>
    )
}

export default Contact;