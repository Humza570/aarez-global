<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'type', 'name', 'email', 'phone', 'service', 'destination', 'residence',
        'age', 'education', 'experience', 'requirements', 'consent',
    ];

    protected function casts(): array
    {
        return ['consent' => 'boolean', 'age' => 'integer'];
    }
}
