import { useEffect, useReducer } from 'react'
import { ShopContext } from './ShopContext'
import { initialState, shopReducer } from './shopReducer'

function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState)

  useEffect(() => {
    localStorage.setItem('shop', JSON.stringify(state))
  }, [state])

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  )
}

export default ShopProvider
