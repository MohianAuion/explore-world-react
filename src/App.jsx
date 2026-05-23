
import { Suspense } from 'react';
import './App.css'
import Countries from "./Components/countries/Countries";

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json());

function App() {


  return (
    <>
     
      <h2>Explore World</h2>

     <Suspense fallback={<p>Country name are loading...</p>}>
      <Countries countriesPromise={countriesPromise}></Countries>
     </Suspense>
    </>
  )
}

export default App
