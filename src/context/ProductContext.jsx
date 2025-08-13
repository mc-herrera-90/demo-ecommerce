import { useContext, createContext, useState } from 'react';

export default ({ children }) => {


    const [products, setProducts] = useState([]);


    const ProductContext = createContext();

    return (
        <ProductContext.Provider value={{products, setProducts}}>
            {children }
        </ProductContext.Provider>
    )
}