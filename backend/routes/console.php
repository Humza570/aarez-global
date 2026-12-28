<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;

Artisan::command('admin:create {email}', function () {
    $email = strtolower($this->argument('email'));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 255) {
        $this->error('Enter a valid admin email address.');
        return 1;
    }
    if (User::where('email', $email)->exists()) {
        $this->error('This email is already registered.');
        return 1;
    }
    $password = $this->secret('Password (at least 12 bytes, maximum 72)');
    if (!is_string($password) || strlen($password) < 12 || strlen($password) > 72 || $password !== $this->secret('Confirm password')) {
        $this->error('The password length or confirmation is invalid.');
        return 1;
    }
    User::create(['name' => 'Aarez Global Admin', 'email' => $email, 'password' => $password]);
    $this->info('Admin account created.');
    return 0;
})->purpose('Create an inbox administrator');
