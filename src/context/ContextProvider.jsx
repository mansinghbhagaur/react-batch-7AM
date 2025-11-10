import { useState } from "react";
import { store } from "./Store";

const ContextProvider = ({children}) => {
    const [count, setCount] = useState(10);
    return (
        <store.Provider value={{count, setCount}}>
            {children}
        </store.Provider>
    )
}

export default ContextProvider;