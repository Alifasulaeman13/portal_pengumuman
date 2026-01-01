'use client';

import { authService, pengumumanService, ASSET_URL } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { use, useEffect, useState } from 'react';

export default function EditPengumuman({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const unwrappedParams = use(params);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        judul: '',
        konten: '',
        status: 'draft',
        prioritas: 'sedang',
        tanggal_mulai: '',
        tanggal_selesai: '',
        gambar: '',
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!authService.isAuthenticated()) {
            router.push('/login');
            return;
        }
        loadPengumuman();
    }, []);

    const loadPengumuman = async () => {
        try {
            const response = await pengumumanService.getById(parseInt(unwrappedParams.id));
            const data = response.data;

            // Format datetime for input
            const formatDateTime = (dateStr: string | null) => {
                if (!dateStr) return '';
                return new Date(dateStr).toISOString().slice(0, 16);
            };

            setFormData({
                judul: data.judul,
                konten: data.konten,
                status: data.status,
                prioritas: data.prioritas,
                tanggal_mulai: formatDateTime(data.tanggal_mulai),
                tanggal_selesai: formatDateTime(data.tanggal_selesai),
                gambar: data.gambar || '',
            });

            if (data.gambar) {
                setPreview(`${ASSET_URL}/${data.gambar}`);
            }
        } catch (error) {
            alert('Gagal memuat data pengumuman');
            router.push('/admin');
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('judul', formData.judul);
            formDataToSend.append('konten', formData.konten);
            formDataToSend.append('status', formData.status);
            formDataToSend.append('prioritas', formData.prioritas);

            if (formData.tanggal_mulai) {
                formDataToSend.append('tanggal_mulai', formData.tanggal_mulai);
            }
            if (formData.tanggal_selesai) {
                formDataToSend.append('tanggal_selesai', formData.tanggal_selesai);
            }
            if (imageFile) {
                formDataToSend.append('gambar', imageFile);
            }

            await pengumumanService.update(parseInt(unwrappedParams.id), formDataToSend);
            router.push('/admin');
        } catch (error) {
            alert(error instanceof Error ? error.message : 'Gagal mengupdate pengumuman');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-800">Edit Pengumuman</h1>
                        <p className="text-gray-600">Ubah data pengumuman</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Judul */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Judul <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.judul}
                                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    placeholder="Masukkan judul pengumuman"
                                />
                            </div>

                            {/* Konten */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Konten <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    required
                                    rows={6}
                                    value={formData.konten}
                                    onChange={(e) => setFormData({ ...formData, konten: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    placeholder="Masukkan konten pengumuman"
                                />
                            </div>

                            {/* Status & Prioritas */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    >
                                        <option value="draft">Draft</option>
                                        <option value="published">Published</option>
                                        <option value="archived">Archived</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Prioritas</label>
                                    <select
                                        value={formData.prioritas}
                                        onChange={(e) => setFormData({ ...formData, prioritas: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    >
                                        <option value="rendah">Rendah</option>
                                        <option value="sedang">Sedang</option>
                                        <option value="tinggi">Tinggi</option>
                                    </select>
                                </div>
                            </div>

                            {/* Tanggal */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Mulai</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.tanggal_mulai}
                                        onChange={(e) => setFormData({ ...formData, tanggal_mulai: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Selesai</label>
                                    <input
                                        type="datetime-local"
                                        value={formData.tanggal_selesai}
                                        onChange={(e) => setFormData({ ...formData, tanggal_selesai: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                    />
                                </div>
                            </div>

                            {/* Gambar */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Gambar {formData.gambar && '(Upload baru untuk mengganti)'}
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                {preview && (
                                    <div className="mt-4">
                                        <img src={preview} alt="Preview" className="max-w-xs rounded-lg shadow" />
                                    </div>
                                )}
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50"
                                >
                                    {isSaving ? 'Menyimpan...' : 'Update Pengumuman'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                                >
                                    Batal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
