<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PengumumanController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Authentication routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    
    // User profile management
    Route::put('/user/profile', [UserController::class, 'updateProfile']);
    Route::put('/user/password', [UserController::class, 'changePassword']);
    
    // Protected pengumuman routes (Create, Update, Delete)
    Route::post('/pengumuman', [PengumumanController::class, 'store']);
    Route::put('/pengumuman/{id}', [PengumumanController::class, 'update']);
    Route::delete('/pengumuman/{id}', [PengumumanController::class, 'destroy']);
});

// Public routes
Route::get('/pengumuman', [PengumumanController::class, 'index']);
Route::get('/pengumuman/active', [PengumumanController::class, 'active']);
Route::get('/pengumuman/{id}', [PengumumanController::class, 'show']);

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'message' => 'API Pengumuman is running',
        'timestamp' => now()
    ]);
});
