import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'

const db: { dogs: string[] } = {
  dogs: [
    'Fido',
    'Rex',
    'Buddy',
  ]
}

export const Route = createFileRoute('/api/dogs')({
  server: {
    handlers: {
      GET: getDogs,
      POST: addDog,
    },
  },
})

// async function getDogs({ request }: { request: Request }) {
async function getDogs({ request, params }) {
  console.log('Request received at /api/dogs with params:', params)

  const searchParams = (new URL(request.url)).searchParams
  console.log('Search params:', searchParams)
  console.log('Search param zz:', searchParams.get('zz'))
  console.log('as object', Object.fromEntries(searchParams.entries()))

  return json({ results: db.dogs })
  // return new Response(JSON.stringify(db.dogs), {
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  // })
}

async function addDog({ request, params }) {
  const { name } = (await request.json()) as { name: string }
  db.dogs.push(name)
  return json({ success: true })
}