const TableRow = ({ user }) => {
  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.address.city}</td>
    </tr>
  )
}

export default TableRow