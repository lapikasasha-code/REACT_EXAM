import products from '../data/products'

export const initialState = JSON.parse(localStorage.getItem('shop')) || {
  products,
  cart: [],
  isAdmin: false,
}

export function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] }

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product
        ),
      }

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload),
        cart: state.cart.filter((item) => item.id !== action.payload),
      }

    case 'ADD_TO_CART':
      if (state.cart.some((item) => item.id === action.payload)) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }
      }
      return { ...state, cart: [...state.cart, { id: action.payload, quantity: 1 }] }

    case 'SET_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload) }

    case 'LOGIN':
      return { ...state, isAdmin: true }

    case 'LOGOUT':
      return { ...state, isAdmin: false }

    default:
      return state
  }
}
