import { useContext } from "react";
import { store } from "../context/Store";

const Home = () => {
    const data = useContext(store);
    console.log(data, "data console")
    return (
        <>
        <h1>Home component</h1>
        <h1>Count:{data.count}</h1>
        <button onClick={()=> data.setCount(data.count + 1)}>INcrement</button>
        </>
    )
}

export default Home;