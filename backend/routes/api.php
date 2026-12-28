<?php

use App\Http\Controllers\LeadIntakeController;
use Illuminate\Support\Facades\Route;

Route::post('/leads', LeadIntakeController::class)->middleware('throttle:60,1');
