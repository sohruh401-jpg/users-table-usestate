import { useState } from "react";

function EditModal({ user, onSave, onClose }) {
  const [form, setForm] = useState(user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "age" ? Number(value) : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form className="modal" onSubmit={handleSubmit}>
      <div className="modal-head">
        <img className="modal-avatar" src={form.image} alt={form.name} />
        <div>
          <h2>Tahrirlash</h2>
          <p className="muted">
            {form.name} {form.lastName}
          </p>
        </div>
        <button type="button" className="modal-close" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="form-grid">
        <label>
          Ism
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Familiya
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </label>
        <label>
          Kasbi
          <input name="job" value={form.job} onChange={handleChange} required />
        </label>
        <label>
          Yoshi
          <input
            name="age"
            type="number"
            min="1"
            max="120"
            value={form.age}
            onChange={handleChange}
            required
          />
        </label>
        <label className="full">
          Manzil
          <input name="address" value={form.address} onChange={handleChange} required />
        </label>
        <label className="full">
          Rasm (URL)
          <input name="image" value={form.image} onChange={handleChange} required />
        </label>
        <label className="full">
          Roli
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="Admin">Admin</option>
            <option value="Moderator">Moderator</option>
            <option value="User">User</option>
          </select>
        </label>
      </div>

      <div className="modal-btns">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Bekor qilish
        </button>
        <button type="submit" className="btn btn-primary">
          Saqlash
        </button>
      </div>
    </form>
  );
}

export default EditModal;
