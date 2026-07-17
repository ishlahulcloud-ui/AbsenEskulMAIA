import React, { useState, useEffect } from 'react';
import {
    ClipboardList, History, Users, CheckCircle2, Calendar,
    User, Plus, Trash2, AlertCircle, BarChart2, Star, Download, Save, BookOpen
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const DAFTAR_ESKUL = [
    'English Club', 'Musik', 'Japanese Club', 'Club Rajut', 'Tahfidzul Qur\'an',
    'Jurnalistik', 'Basketball', 'Volley Ball', 'Badminton', 'Karya Ilmiah Remaja (KIR)',
    'Paskibra', 'Bela Diri', 'Futsal', 'Atletik', 'PRAMUKA'
];

export default function App() {
    const [sudahMasuk, setSudahMasuk] = useState(false);
    const [peranPengguna, setPeranPengguna] = useState('');
    const [emailLogin, setEmailLogin] = useState('');
    const [halaman, setHalaman] = useState('beranda');

    const getLocal = (key, initial) => {
        try {
            const saved = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
            return saved ? JSON.parse(saved) : initial;
        } catch {
            return initial;
        }
    };

    const [siswaPerEskul, setSiswaPerEskul] = useState(() => getLocal('siswaPerEskul', {}));
    const [daftarSiswaKelas, setDaftarSiswaKelas] = useState(() => getLocal('daftarSiswaKelas', []));
    const [nilaiSiswa, setNilaiSiswa] = useState(() => getLocal('nilaiSiswa', {}));

    useEffect(() => { localStorage.setItem('siswaPerEskul', JSON.stringify(siswaPerEskul)); }, [siswaPerEskul]);
    useEffect(() => { localStorage.setItem('daftarSiswaKelas', JSON.stringify(daftarSiswaKelas)); }, [daftarSiswaKelas]);
    useEffect(() => { localStorage.setItem('nilaiSiswa', JSON.stringify(nilaiSiswa)); }, [nilaiSiswa]);

    const tanganiMasuk = (email) => {
        const e = email || emailLogin;
        if (e.includes('kesiswaan')) setPeranPengguna('tim_kesiswaan');
        else if (e.includes('walikelas')) setPeranPengguna('wali_kelas');
        else setPeranPengguna('pembina');
        setSudahMasuk(true);
    };

    if (!sudahMasuk) {
        return (
            <div className="min-h-screen bg-emerald-800 flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl">
                    <h1 className="text-3xl font-extrabold text-emerald-900 text-center mb-2">AbsenEskul MAIA</h1>
                    <p className="text-gray-500 text-center mb-8 text-sm">Sistem Monitoring Terpadu</p>
                    <input
                        type="email"
                        placeholder="Masukkan Email Anda..."
                        value={emailLogin}
                        onChange={(e) => setEmailLogin(e.target.value)}
                        className="w-full p-4 mb-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                    <button onClick={() => tanganiMasuk()} className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition">Masuk</button>
                    <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-1 gap-2">
                        <button onClick={() => tanganiMasuk('pembina@maia.sch.id')} className="text-[10px] text-emerald-600 bg-emerald-50 p-2 rounded">Simulasi Pembina</button>
                        <button onClick={() => tanganiMasuk('kesiswaan@maia.sch.id')} className="text-[10px] text-blue-600 bg-blue-50 p-2 rounded">Simulasi Tim Kesiswaan</button>
                        <button onClick={() => tanganiMasuk('walikelas@maia.sch.id')} className="text-[10px] text-purple-600 bg-purple-50 p-2 rounded">Simulasi Wali Kelas</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-10">
                <h2 className="font-bold text-emerald-800">AbsenEskul MAIA</h2>
                <button onClick={() => setSudahMasuk(false)} className="text-xs text-red-500 underline">Keluar</button>
            </header>

            <main className="p-4 space-y-4">
                {peranPengguna === 'tim_kesiswaan' && (
                    <div className="bg-white p-6 rounded-2xl shadow-sm border">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><BarChart2 className="text-emerald-600" /> Dashboard Kesiswaan</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={[{ name: 'Pramuka', val: 80 }, { name: 'Futsal', val: 65 }, { name: 'Musik', val: 45 }]}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" fontSize={10} />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="val" fill="#059669" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <button className="flex-1 bg-emerald-600 text-white p-3 rounded-lg text-sm font-bold">Cetak Rapor PTS</button>
                            <button className="flex-1 bg-blue-600 text-white p-3 rounded-lg text-sm font-bold">Cetak Rapor PAS</button>
                        </div>
                    </div>
                )}

                <div className="bg-white p-6 rounded-2xl shadow-sm border">
                    <h3 className="font-bold text-lg mb-2">Informasi Akun</h3>
                    <p className="text-sm text-gray-600 uppercase font-semibold">{peranPengguna.replace('_', ' ')}</p>
                    <p className="text-xs text-gray-400">Selamat datang di sistem manajemen MA Ishlahul Amanah.</p>
                </div>
            </main>
        </div>
    );
}
