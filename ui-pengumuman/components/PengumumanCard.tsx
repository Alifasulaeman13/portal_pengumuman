'use client';

import { Pengumuman, pengumumanService } from '@/lib/api';
import Image from 'next/image';
import { useState } from 'react';

interface PengumumanCardProps {
    pengumuman: Pengumuman;
}

const priorityColors = {
    tinggi: 'bg-red-100 text-red-700 border-red-200',
    sedang: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    rendah: 'bg-green-100 text-green-700 border-green-200',
};

const priorityIcons = {
    tinggi: '🔴',
    sedang: '🟡',
    rendah: '🟢',
};

export default function PengumumanCard({ pengumuman }: PengumumanCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    return (
        <>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Image */}
                {pengumuman.gambar && (
                    <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
                        <Image
                            src={pengumumanService.getImageUrl(pengumuman.gambar)}
                            alt={pengumuman.judul}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                )}

                {/* Content */}
                <div className="p-6">
                    {/* Priority Badge */}
                    <div className="flex items-center gap-2 mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${priorityColors[pengumuman.prioritas]}`}>
                            {priorityIcons[pengumuman.prioritas]} {pengumuman.prioritas.toUpperCase()}
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                        {pengumuman.judul}
                    </h2>

                    {/* Content */}
                    <p className="text-gray-600 mb-4 line-clamp-3">
                        {pengumuman.konten}
                    </p>

                    {/* Date Range */}
                    {(pengumuman.tanggal_mulai || pengumuman.tanggal_selesai) && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span suppressHydrationWarning>
                                {pengumuman.tanggal_mulai && formatDate(pengumuman.tanggal_mulai)}
                                {pengumuman.tanggal_mulai && pengumuman.tanggal_selesai && ' - '}
                                {pengumuman.tanggal_selesai && formatDate(pengumuman.tanggal_selesai)}
                            </span>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-xs text-gray-400" suppressHydrationWarning>
                            {formatDate(pengumuman.created_at)}
                        </span>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1 transition-colors hover:gap-2"
                        >
                            Baca Selengkapnya
                            <svg className="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setIsModalOpen(false)}>
                    <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border-2 border-white/30 bg-white/20`}>
                                            {priorityIcons[pengumuman.prioritas]} {pengumuman.prioritas.toUpperCase()}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2">{pengumuman.judul}</h2>
                                    <p className="text-blue-100 text-sm">
                                        Dipublikasikan: {formatDate(pengumuman.created_at)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6">
                            {/* Image */}
                            {pengumuman.gambar && (
                                <div className="relative h-64 sm:h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl overflow-hidden mb-6">
                                    <Image
                                        src={pengumumanService.getImageUrl(pengumuman.gambar)}
                                        alt={pengumuman.judul}
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                </div>
                            )}

                            {/* Date Range Info */}
                            {(pengumuman.tanggal_mulai || pengumuman.tanggal_selesai) && (
                                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
                                    <div className="flex items-center gap-3 text-blue-900">
                                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <div className="text-sm">
                                            <p className="font-semibold">Periode Pengumuman:</p>
                                            <p>
                                                {pengumuman.tanggal_mulai && `Mulai: ${formatDate(pengumuman.tanggal_mulai)}`}
                                                {pengumuman.tanggal_mulai && pengumuman.tanggal_selesai && <br />}
                                                {pengumuman.tanggal_selesai && `Selesai: ${formatDate(pengumuman.tanggal_selesai)}`}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Main Content */}
                            <div className="prose prose-lg max-w-none">
                                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {pengumuman.konten}
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="border-t border-gray-200 p-6 bg-gray-50 rounded-b-2xl">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
