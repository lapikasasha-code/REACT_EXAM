import { createContext, useContext } from 'react'

export const ShopContext = createContext()

export function useShop() {
  return useContext(ShopContext)
}
