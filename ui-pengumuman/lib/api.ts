// Use container hostname (api-pengumuman) for server-side, localhost for client-side
const API_URL = typeof window === 'undefined'
    ? 'http://api-pengumuman:8000/api'  // Server-side (Next.js server)
    : (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'); // Client-side (browser)
const ASSET_URL = process.env.NEXT_PUBLIC_ASSET_URL || 'http://localhost:8000/storage';

export interface Pengumuman {
    id: number;
    judul: string;
    konten: string;
    gambar: string | null;
    status: 'draft' | 'published' | 'archived';
    prioritas: 'rendah' | 'sedang' | 'tinggi';
    tanggal_mulai: string | null;
    tanggal_selesai: string | null;
    created_by: number | null;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface PaginatedResponse<T> {
    success: boolean;
    message: string;
    data: {
        data: T[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

// Helper to get auth token from cookies
function getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;

    const cookies = document.cookie.split(';');
    const tokenCookie = cookies.find(c => c.trim().startsWith('auth_token='));
    return tokenCookie ? tokenCookie.split('=')[1] : null;
}

// Helper to get auth headers
function getAuthHeaders(): HeadersInit {
    const token = getAuthToken();
    return token ? { 'Authorization': `Bearer ${token}` } : {};
}

class AuthService {
    async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
        }

        const data = await response.json();

        // Save token to cookie
        if (data.success && data.data.token) {
            document.cookie = `auth_token=${data.data.token}; path=/; max-age=604800`; // 7 days
        }

        return data;
    }

    async logout(): Promise<void> {
        const token = getAuthToken();
        if (!token) return;

        try {
            await fetch(`${API_URL}/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
        } finally {
            // Always remove token from cookies
            document.cookie = 'auth_token=; path=/; max-age=0';
        }
    }

    async getUser(): Promise<ApiResponse<User>> {
        const token = getAuthToken();
        if (!token) {
            throw new Error('Not authenticated');
        }

        const response = await fetch(`${API_URL}/user`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user');
        }

        return response.json();
    }

    async updateProfile(data: { name: string; email: string }): Promise<ApiResponse<User>> {
        const headers = getAuthHeaders();

        const response = await fetch(`${API_URL}/user/profile`, {
            method: 'PUT',
            headers: {
                ...headers,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update profile');
        }

        return response.json();
    }

    async changePassword(data: {
        current_password: string;
        new_password: string;
        new_password_confirmation: string;
    }): Promise<ApiResponse<any>> {
        const headers = getAuthHeaders();

        const response = await fetch(`${API_URL}/user/password`, {
            method: 'PUT',
            headers: {
                ...headers,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to change password');
        }

        return response.json();
    }

    isAuthenticated(): boolean {
        return getAuthToken() !== null;
    }
}

class PengumumanService {
    async getAll(params?: {
        status?: string;
        prioritas?: string;
        active?: boolean;
        sort_by?: string;
        sort_order?: 'asc' | 'desc';
        per_page?: number;
        page?: number;
    }): Promise<PaginatedResponse<Pengumuman>> {
        const queryParams = new URLSearchParams();

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    queryParams.append(key, value.toString());
                }
            });
        }

        const url = `${API_URL}/pengumuman?${queryParams.toString()}`;
        const response = await fetch(url, {
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch pengumuman');
        }

        return response.json();
    }

    async getActive(): Promise<ApiResponse<Pengumuman[]>> {
        const response = await fetch(`${API_URL}/pengumuman/active`, {
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch active pengumuman');
        }

        return response.json();
    }

    async getById(id: number): Promise<ApiResponse<Pengumuman>> {
        const response = await fetch(`${API_URL}/pengumuman/${id}`, {
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch pengumuman');
        }

        return response.json();
    }

    async create(data: FormData): Promise<ApiResponse<Pengumuman>> {
        const response = await fetch(`${API_URL}/pengumuman`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: data,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to create pengumuman');
        }

        return response.json();
    }

    async update(id: number, data: FormData): Promise<ApiResponse<Pengumuman>> {
        // Laravel doesn't support PUT/PATCH with FormData directly
        data.append('_method', 'PUT');

        const response = await fetch(`${API_URL}/pengumuman/${id}`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: data,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update pengumuman');
        }

        return response.json();
    }

    async delete(id: number): Promise<ApiResponse<null>> {
        const response = await fetch(`${API_URL}/pengumuman/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete pengumuman');
        }

        return response.json();
    }

    getImageUrl(path: string | null): string {
        if (!path) return '/placeholder.png';
        return `${ASSET_URL}/${path}`;
    }
}

export const authService = new AuthService();
export const pengumumanService = new PengumumanService();
export { ASSET_URL };
