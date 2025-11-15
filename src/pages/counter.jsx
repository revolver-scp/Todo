import { Suspense } from 'react'
import { useAtomValue } from 'jotai'
import { userAtom } from '../asyncReducer'
const UsersList = () => {
  const users = useAtomValue(userAtom)
  return (
    <>
      {users?.map(e => {
        return (
          <p key={e.id}>{e.name}</p>
        )
      })}
    </>
  )
}
export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UsersList />
    </Suspense>
  )
}