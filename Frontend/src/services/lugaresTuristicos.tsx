export const allLugaresTuristicos = async () => {
  const response = await fetch('http://localhost:3333/api/lugaresTuristicos')
  const data = await response.json()
  return data.lugaresTuristicos
}
