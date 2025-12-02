import { createFileRoute, useRouter } from '@tanstack/react-router'
import { getCount, updateCount } from './index.server'
import { useEffect, useState } from 'react'

function getDogs() {
  return fetch('/api/dogs')
    .then((res) => res.json().then((data) => data.results) as Promise<string[]>)
}

export const Route = createFileRoute('/')({
  component: Home,
  loader: async () => await getCount(),
})

function Home() {
  const router = useRouter()
  const state = Route.useLoaderData()
  const [dogs, setDogs] = useState<Array<string>>([])

  useEffect(() => {
    getDogs().then(setDogs)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => {
          updateCount({ data: 1 }).then(() => {
            router.invalidate()
          })
        }}
      >
        Add 1 to {state}?
      </button>
      <ul>
        {dogs.map((dog) => (
          <li key={dog}>{dog}</li>
        ))}
      </ul>
    </>
  )
}