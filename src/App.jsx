import { Suspense } from 'react'
import './App.css'
import Countries from './Component/Countries/Countries'

  const fetchJsonApi = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all")
  return res.json()
  }

function App() {
  const jsonPromise = fetchJsonApi();
  return (
    <>
      <h1>React app on the go</h1>
      <Suspense fallback = {<p>Loading...</p>}>
        <Countries jsonPromise = {jsonPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
