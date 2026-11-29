// import api from './api'
import { getActivePuskesmas } from "./puskesmasAdminService";

const USE_MOCK = true; // ubah ke false saat API back-end siap

const USERS_KEY = "mock_users";

const seedUsers = [
  {
    id: 1,
    name: "Admin",
    email: "admin@test.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "Puskesmas Contoh",
    email: "puskesmas@test.com",
    password: "puskesmas123",
    role: "puskesmas",
  },
];

function getMockUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers));
  return seedUsers;
}

const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms));

export async function loginRequest({ email, password }) {
  if (!USE_MOCK) {
    const res = await api.post("/auth/login", { email, password });
    return res.data; // diharapkan: { token, user: { name, role, ... } }
  }

  await delay();
  const found = getMockUsers().find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!found) throw new Error("Email atau kata sandi salah");
  if (!found) throw new Error("Email atau kata sandi salah");
  if (found.isActive === false)
    throw new Error("Akun dinonaktifkan. Hubungi admin.");

  const { password: _pw, ...user } = found;
  return { token: `mock-token-${user.id}`, user };
}

export async function registerRequest(data) {
  if (!USE_MOCK) {
    const res = await api.post("/auth/register", data);
    return res.data;
  }

  await delay();
  const users = getMockUsers();
  if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error("Email sudah terdaftar");
  }

  const newUser = {
    id: Date.now(),
    name: data.name,
    email: data.email,
    phone: data.phone,
    address: data.address,
    puskesmasId: data.puskesmasId,
    password: data.password,
    role: "user",
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  return { message: "Registrasi berhasil" };
}

// Daftar puskesmas untuk dropdown. Nanti: api.get('/puskesmas')
export async function getPuskesmasList() {
  return getActivePuskesmas();
}

export async function updateProfileRequest(userId, data) {
  if (!USE_MOCK) return (await api.put('/auth/profile', data)).data // user terbaru

  await delay()
  const users = getMockUsers()
  const me = users.find((u) => String(u.id) === String(userId))
  if (!me) throw new Error('Akun tidak ditemukan')

  const name = data.name.trim()
  if (users.some((u) => u.id !== me.id && u.name === name)) {
    throw new Error('Nama sudah dipakai akun lain (batasan data contoh)')
  }

  const patch = { name, phone: data.phone || '' }
  if (me.role === 'user') {
    patch.address = data.address
    patch.puskesmasId = data.puskesmasId
    // Pindahkan data anak agar tidak "hilang" saat nama berubah (khusus mock)
    if (name !== me.name) {
      const old = localStorage.getItem(`children_${me.name}`)
      if (old !== null) {
        localStorage.setItem(`children_${name}`, old)
        localStorage.removeItem(`children_${me.name}`)
      }
    }
  }

  const updated = { ...me, ...patch }
  localStorage.setItem(USERS_KEY, JSON.stringify(users.map((u) => (u.id === me.id ? updated : u))))
  const { password: _pw, ...safe } = updated
  return safe
}

export async function changePasswordRequest(userId, { currentPassword, newPassword }) {
  if (!USE_MOCK) {
    await api.put('/auth/password', { currentPassword, newPassword })
    return
  }

  await delay()
  const users = getMockUsers()
  const me = users.find((u) => String(u.id) === String(userId))
  if (!me) throw new Error('Akun tidak ditemukan')
  if (me.password !== currentPassword) throw new Error('Kata sandi saat ini salah')

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users.map((u) => (u.id === me.id ? { ...u, password: newPassword, mustChangePassword: false } : u))),
  )
}