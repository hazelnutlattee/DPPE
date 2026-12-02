
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PermissionReviewController;

// Home Page
Route::inertia('/', 'welcome')->name('home');

// About & Help Page
Route::inertia('/about', 'about')->name('about');

// Dashboard - Local Storage Authentication
Route::inertia('/dashboard', 'dashboard')->name('dashboard');

// Permission Workbench
Route::inertia('/permission-workbench', 'permission-workbench')
    ->name('permission-workbench');

// 12 Apps
Route::inertia('/apps', 'apps')->name('apps');

// Permission Review Routes - Keep Laravel Authentication
Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/permission-reviews', [PermissionReviewController::class, 'store']);

    Route::get('/my-reviews', [PermissionReviewController::class, 'index']);

    Route::delete('/permission-reviews/{id}', [PermissionReviewController::class, 'destroy']);
});

require __DIR__ . '/settings.php';
