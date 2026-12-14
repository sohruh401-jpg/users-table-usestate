import { useState } from "react";
import users from "./data/users.js";
import UsersTable from "./components/UsersTable.jsx";
import EditModal from "./components/EditModal.jsx";

function App() {
  const [userList, setUserList] = useState(users);
  const [editingUser, setEditingUser] = useState(null);
  const [savedUser, setSavedUser] = useState(null);

  // Delete bosilganda user ro'yxatdan o'chadi
  const handleDelete = (id) => {
    setUserList(userList.filter((user) => user.id !== id));
  };

  // Edit bosilganda modal ochiladi
  const handleEdit = (user) => {
    setEditingUser(user);
  };

  // Forma submit bo'lganda ma'lumot yangilanadi va chiqariladi
  const handleSave = (updatedUser) => {
    setUserList(
      userList.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
    setSavedUser(updatedUser);
    setEditingUser(null);
  };

  const admins = userList.filter((user) => user.role === "Admin").length;
  const avgAge = userList.length
    ? Math.round(userList.reduce((sum, user) => sum + Number(user.age), 0) / userList.length)
    : 0;

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="header-label">useState · 4-dars vazifa</p>
          <h1>Foydalanuvchilar</h1>
          <p className="header-text">
            Jadvaldagi foydalanuvchini tahrirlash yoki o'chirish mumkin
          </p>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat-num">{userList.length}</span>
            <span className="stat-text">Jami</span>
          </div>
          <div className="stat">
            <span className="stat-num">{admins}</span>
            <span className="stat-text">Admin</span>
          </div>
          <div className="stat">
            <span className="stat-num">{avgAge}</span>
            <span className="stat-text">O'rtacha yosh</span>
          </div>
        </div>
      </header>

      {savedUser && (
        <div className="saved">
          <img src={savedUser.image} alt={savedUser.name} />
          <div className="saved-info">
            <p className="saved-title">Ma'lumotlar saqlandi ✓</p>
            <p>
              <b>
                {savedUser.name} {savedUser.lastName}
              </b>{" "}
              · {savedUser.job} · {savedUser.age} yosh · {savedUser.address} ·{" "}
              {savedUser.role}
            </p>
          </div>
          <button className="saved-close" onClick={() => setSavedUser(null)}>
            ✕
          </button>
        </div>
      )}

      {userList.length > 0 ? (
        <UsersTable users={userList} onDelete={handleDelete} onEdit={handleEdit} />
      ) : (
        <div className="empty">
          <p>Hamma foydalanuvchilar o'chirildi 🙂</p>
          <button className="btn btn-primary" onClick={() => setUserList(users)}>
            Qayta tiklash
          </button>
        </div>
      )}

      {editingUser && (
        <div className="overlay" onClick={() => setEditingUser(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <EditModal
              user={editingUser}
              onSave={handleSave}
              onClose={() => setEditingUser(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
