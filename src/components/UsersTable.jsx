function UsersTable({ users, onDelete, onEdit }) {
  return (
    <div className="table-card">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Foydalanuvchi</th>
            <th>Kasbi</th>
            <th>Yoshi</th>
            <th>Manzil</th>
            <th>Roli</th>
            <th className="right">Amallar</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td data-label="#" className="muted">
                {index + 1}
              </td>
              <td data-label="Foydalanuvchi">
                <div className="user">
                  <img className="avatar" src={user.image} alt={user.name} />
                  <div>
                    <p className="user-name">
                      {user.name} {user.lastName}
                    </p>
                    <p className="user-id">ID: {user.id}</p>
                  </div>
                </div>
              </td>
              <td data-label="Kasbi">{user.job}</td>
              <td data-label="Yoshi">{user.age}</td>
              <td data-label="Manzil" className="muted">
                {user.address}
              </td>
              <td data-label="Roli">
                <span className={`role role-${user.role.toLowerCase()}`}>{user.role}</span>
              </td>
              <td data-label="Amallar" className="right">
                <div className="actions">
                  <button className="btn btn-edit" onClick={() => onEdit(user)}>
                    Edit
                  </button>
                  <button className="btn btn-delete" onClick={() => onDelete(user.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
