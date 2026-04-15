import { useEffect, useState } from 'react'
import TableRow from './TableRow'

const DataTable = () => {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(json => setData(json))
  }, [])

  const filteredData = data.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(user => (
            <TableRow key={user.id} user={user} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable