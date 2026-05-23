import { useState, useEffect } from "react";

export default function usePoke() {
  const [pokemons, setPoke] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function searchPokemons() {
      setLoading(true)
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon")
        const data = await response.json()
        setPoke(data)
      } catch (e) {
        console.log(e)
        setError(true)
        setLoading(false)
      } finally {
        setLoading(false)
      }

    }
    searchPokemons()
  }, [])

  return { pokemons, loading, error }

}