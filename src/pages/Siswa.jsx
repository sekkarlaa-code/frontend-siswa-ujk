import { useState, useEffect } from 'react';
import axios from 'axios';

function Siswa() {
  const [listSiswa, setListSiswa] = useState([]); // Kantong untuk menyimpan semua data siswa dari database
  const [isEdit, setIsEdit] = useState(false);    // Penanda status: false = Tambah Baru, true = Edit Data

  // menyimpan data yang sedang diketik di dalam form input
  const [form, setForm] = useState({
    kode_siswa: '',
    nama_siswa: '',
    alamat_siswa: '',
    tgl_siswa: '',
    jurusan_siswa: ''
  });

  // Alamat URL API Backend
  const API_URL = 'http://localhost:3000/api/siswa';

  // =========================================================================
  // CRUD 
  // =========================================================================

  // READ. Fungsi untuk mengambil data siswa dari database backend
  const fetchSiswa = async () => {
    try {
      const response = await axios.get(API_URL);
      setListSiswa(response.data); // Memasukkan data hasil Axios ke listSiswa
    } catch (error) {
      console.error('Gagal mengambil data siswa:', error);
    }
  };

  // Otomatis ngambil data saat halaman web pertama kali dimuat
  useEffect(() => {
    fetchSiswa();
  }, []);

  // Fungsi untuk mendeteksi setiap huruf yang diketik user di form input. buat tau isi formnya/simpan sementara difrontend
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // CREATE & UPDATE. STOMBOL SIMPAN & EDIT
  const handleSubmit = async (e) => {
    e.preventDefault(); // Mencegah halaman web refresh/reload otomatis

    try {
      if (isEdit) {
        // Jika sedang status EDIT, panggil API UPDATE (PUT) ke backend
        await axios.put(`${API_URL}/${form.kode_siswa}`, form);
        alert('Data siswa berhasil diperbarui!');
      } else {
        // Jika sedang status TAMBAH BARU, panggil API CREATE (POST) ke backend
        await axios.post(API_URL, form);
        alert('Data siswa berhasil ditambahkan!');
      }
      handleReset(); // Bersihkan form jadi kosong
      fetchSiswa();  // Refresh tabel otomatis agar data terbaru langsung muncul
    } catch (error) {
      alert('Gagal menyimpan data: ' + error.response?.data?.message);
    }
  };

  // tombol EDIT di AKSI
  const handleEdit = (siswa) => {
    setIsEdit(true); // ngubah tombol simpan menjadi update
    
    // Potong format tanggal bawaan database (YYYY-MM-DDTHH:mm:ss.000Z) menjadi hanya (YYYY-MM-DD)
    const tanggalFormatted = siswa.tgl_siswa ? siswa.tgl_siswa.substring(0, 10) : '';

    // Naikkan data dari tabel ke kolom form input di atas
    setForm({
      kode_siswa: siswa.kode_siswa,
      nama_siswa: siswa.nama_siswa,
      alamat_siswa: siswa.alamat_siswa,
      tgl_siswa: tanggalFormatted,
      jurusan_siswa: siswa.jurusan_siswa
    });
  };

  // DELETE. tombol hapus
  const handleDelete = async (kode) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) {
      try {
        await axios.delete(`${API_URL}/${kode}`);
        alert('Data siswa berhasil dihapus!');
        fetchSiswa(); // Refresh tabel otomatis
      } catch (error) {
        console.error('Gagal menghapus data:', error);
      }
    }
  };

  // saat tombol "Reset" diklik form jadi kosong
  const handleReset = () => {
    setIsEdit(false); // Kembalikan ke mode tambah baru
    setForm({
      kode_siswa: '',
      nama_siswa: '',
      alamat_siswa: '',
      tgl_siswa: '',
      jurusan_siswa: ''
    });
  };

  // =========================================================================
  // LAYOUT
  // =========================================================================
  return (
    <div>
      {/* NAVBAR ATAS */}
      <nav className="navbar navbar-dark bg-primary shadow-sm mb-4">
        <div className="container-fluid px-4">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-mortarboard-fill me-2"></i>DATA SISWA
          </span>
        </div>
      </nav>

      {/* DATA SISWA */}
      <div className="container-fluid px-4 mb-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Data Siswa</h2>
        </div>

        {/* FORM INPUT (TAMBAH / EDIT SISWA) */}
        <div className="card shadow-sm mb-4 border-0">
          <div className="card-header bg-white fw-bold text-primary border-bottom py-3 d-flex justify-content-start align-items-center">
            <i className="bi bi-pencil-square me-2"></i>Tambah / Edit Siswa
          </div>
          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-4 text-start">
                  <label className="form-label fw-semibold text-secondary">Kode Siswa</label>
                  <input 
                    type="text" 
                    name="kode_siswa" 
                    className="form-control py-2" 
                    placeholder="Masukkan kode siswa"
                    value={form.kode_siswa}
                    onChange={handleChange}
                    disabled={isEdit} // Kunci input kode jika sedang edit (karena kode_siswa adalah Primary Key)
                    required 
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-secondary">Nama Siswa</label>
                  <input 
                    type="text" 
                    name="nama_siswa" 
                    className="form-control py-2" 
                    placeholder="Masukkan nama siswa"
                    value={form.nama_siswa}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-secondary">Alamat</label>
                  <input 
                    type="text" 
                    name="alamat_siswa" 
                    className="form-control py-2" 
                    placeholder="Masukkan alamat siswa"
                    value={form.alamat_siswa}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-secondary">Tanggal Lahir</label>
                  <input 
                    type="date" 
                    name="tgl_siswa" 
                    className="form-control py-2" 
                    value={form.tgl_siswa}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-secondary">Jurusan</label>
                  <input 
                    type="text" 
                    name="jurusan_siswa" 
                    className="form-control py-2" 
                    placeholder="Masukkan jurusan"
                    value={form.jurusan_siswa}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>

              {/* TOMBOL UPDATE & SIMPAN */}
              <div className="d-flex justify-content-end gap-2 mt-4">
                <button type="button" className="btn btn-light border px-4" onClick={handleReset}>
                  Reset
                </button>
                <button type="submit" className="btn btn-primary px-4">
                  {isEdit ? (
                    <><i className="bi bi-floppy-fill me-2"></i>Update</>
                  ) : (
                    <><i className="bi bi-floppy-fill me-2"></i>Simpan</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* TABEL DAFTAR SISWA */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-white fw-bold text-primary d-flex justify-content-between align-items-center py-3 border-bottom">
            <span><i className="bi bi-people-fill me-2"></i>Daftar Siswa</span>
            <button className="btn btn-sm btn-outline-primary px-3" onClick={fetchSiswa}>
              <i className="bi bi-arrow-clockwise me-1"></i>Refresh
            </button>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0 align-middle">
                <thead className="table-primary text-center">
                  <tr>
                    <th width="5%">No</th>
                    <th width="15%">Kode Siswa</th>
                    <th width="25%">Nama Siswa</th>
                    <th width="25%">Alamat</th>
                    <th width="15%">Tanggal Lahir</th>
                    <th width="15%">Jurusan</th>
                    <th width="20%">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {listSiswa.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        <i className="bi bi-inbox me-2"></i>Belum ada data siswa di database.
                      </td>
                    </tr>
                  ) : (
                    listSiswa.map((siswa, index) => (
                      <tr key={siswa.kode_siswa} className="text-center">
                        <td>{index + 1}</td>
                        <td className="fw-bold text-secondary">{siswa.kode_siswa}</td>
                        <td className="text-start px-3">{siswa.nama_siswa}</td>
                        <td className="text-start px-3">{siswa.alamat_siswa}</td>
                        <td>{siswa.tgl_siswa ? siswa.tgl_siswa.substring(0, 10) : '-'}</td>
                        <td>{siswa.jurusan_siswa}</td>
                        <td>
                          <div className="d-flex justify-content-center gap-2">
                            <button className="btn btn-warning btn-sm fw-medium text-white px-3" onClick={() => handleEdit(siswa)}>
                              <i className="bi bi-pencil-fill me-1"></i>Edit
                            </button>
                            <button className="btn btn-danger btn-sm fw-medium px-3" onClick={() => handleDelete(siswa.kode_siswa)}>
                              <i className="bi bi-trash-fill me-1"></i>Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Siswa;