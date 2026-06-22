import { useEffect, useState } from "react";
import { api } from "../../../services/api";

interface Sheep {
  id: number;
  name: string;
  age_month: number;
  weight: number;
  price: number;
  quantity: number;
  deskripsi: string;
}

export default function ManajemenTernak() {
  const [sheeps, setSheeps] = useState<Sheep[]>([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    age_month: "",
    weight: "",
    price: "",
    quantity: "",
    deskripsi: "",
    images: [] as File[],
  });

  // =========================
  // GET
  // =========================
  const getSheeps = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/sheep");

      setSheeps(response.data.data); // IMPORTANT FIX
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSheeps();
  }, []);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setForm({ ...form, images: Array.from(e.target.files) });
  };

  // =========================
  // RESET
  // =========================
  const resetForm = () => {
    setForm({
      name: "",
      age_month: "",
      weight: "",
      price: "",
      quantity: "",
      deskripsi: "",
      images: [],
    });
    setEditId(null);
  };

  // =========================
  // CREATE
  // =========================
  const createSheep = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("age_month", form.age_month);
      formData.append("weight", form.weight);
      formData.append("price", form.price);
      formData.append("quantity", form.quantity);
      formData.append("deskripsi", form.deskripsi);

      form.images.forEach((img) => {
        formData.append("images", img);
      });

      await api.post("/admin/sheep", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await getSheeps();
      resetForm();
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // UPDATE
  // =========================
  const updateSheep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editId) return;

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("age_month", form.age_month);
      formData.append("weight", form.weight);
      formData.append("price", form.price);
      formData.append("quantity", form.quantity);
      formData.append("deskripsi", form.deskripsi);

      form.images.forEach((img) => {
        formData.append("images", img);
      });

      await api.put(`/admin/sheep/${editId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await getSheeps();
      resetForm();
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // DELETE
  // =========================
  const deleteSheep = async (id: number) => {
    if (!confirm("Yakin hapus data?")) return;

    await api.delete(`/admin/sheep/${id}`);
    await getSheeps();
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (item: Sheep) => {
    setEditId(item.id);

    setForm({
      name: item.name,
      age_month: String(item.age_month),
      weight: String(item.weight),
      price: String(item.price),
      quantity: String(item.quantity),
      deskripsi: item.deskripsi,
      images: [],
    });

    setShowModal(true);
  };

  // =========================
  // UI
  // =========================
  return (
    <div id="dashboard-page" className="p-6">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Manajemen Ternak</h1>

        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Tambah Ternak
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-left">Umur</th>
              <th className="p-3 text-left">Berat</th>
              <th className="p-3 text-left">Harga</th>
              <th className="p-3 text-left">Qty</th>
              <th className="p-3 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td className="p-3">Loading...</td></tr>
            ) : (
              sheeps.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.age_month}</td>
                  <td className="p-3">{s.weight}</td>
                  <td className="p-3">{s.price}</td>
                  <td className="p-3">{s.quantity}</td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => handleEdit(s)} className="bg-blue-500 px-2 text-white rounded">
                      Edit
                    </button>

                    <button onClick={() => deleteSheep(s.id)} className="bg-red-500 px-2 text-white rounded">
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-full max-w-lg">

            <h2 className="text-xl font-bold mb-4">
              {editId ? "Edit" : "Tambah"} Ternak
            </h2>

            <form onSubmit={editId ? updateSheep : createSheep} className="space-y-3">

              <input name="name" value={form.name} onChange={handleChange} placeholder="Nama" className="border p-2 w-full" />

              <input name="age_month" value={form.age_month} onChange={handleChange} placeholder="Umur" className="border p-2 w-full" />

              <input name="weight" value={form.weight} onChange={handleChange} placeholder="Berat" className="border p-2 w-full" />

              <input name="price" value={form.price} onChange={handleChange} placeholder="Harga" className="border p-2 w-full" />

              <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Qty" className="border p-2 w-full" />

              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} className="border p-2 w-full" />

              <input type="file" multiple onChange={handleImageChange} className="border p-2 w-full" />

              <button className="bg-green-600 text-white px-4 py-2 w-full">
                {editId ? "Update" : "Simpan"}
              </button>

            </form>

          </div>
        </div>
      )}
    </div>
  );
}