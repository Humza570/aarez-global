<?php

use App\Http\Controllers\InboxController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;

Route::middleware('guest')->group(function () {
    Route::view('/login', 'login')->name('login');

    Route::post('/login', function (Request $request) {
        $credentials = $request->validate(['email' => 'required|email|max:255', 'password' => 'required|string|max:255']);
        if (!Auth::attempt($credentials)) {
            throw ValidationException::withMessages(['email' => 'The sign-in details did not match.']);
        }
        $request->session()->regenerate();
        return redirect()->intended(route('dashboard'));
    })->middleware('throttle:5,1');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [InboxController::class, 'index'])->name('dashboard');
    Route::get('/inbox/{type}', [InboxController::class, 'list'])
        ->whereIn('type', ['consultation', 'assessment'])->name('inbox');
    Route::get('/inbox/{type}/export', [InboxController::class, 'export'])
        ->whereIn('type', ['consultation', 'assessment'])->name('inbox.export');
    Route::post('/inbox/{type}/export', [InboxController::class, 'checkpointExport'])
        ->whereIn('type', ['consultation', 'assessment'])->name('inbox.export.checkpoint');
    Route::get('/leads/{lead}', [InboxController::class, 'show'])->name('leads.show');

    Route::post('/logout', function (Request $request) {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route('login');
    })->name('logout');
});
