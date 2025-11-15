import axios from 'axios'
import { atom } from 'jotai'
export const userAtom = atom(async () => {
  const { data } = await axios('https://68cab5f5430c4476c34aa18f.mockapi.io/luxury/products/Users')
  return data.data
})