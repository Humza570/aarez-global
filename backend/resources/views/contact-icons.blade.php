@php($whatsapp = preg_match('/^\s*(\+|00)/', $lead->phone) ? preg_replace(['/\D/', '/^00/'], '', $lead->phone) : null)
<a class="action" href="mailto:{{ $lead->email }}" data-tip="Email" aria-label="Email {{ $lead->name }}">@include('icon', ['name' => 'mail'])</a>
<a class="action" href="tel:{{ preg_replace('/[^0-9+]/', '', $lead->phone) }}" data-tip="Call" aria-label="Call {{ $lead->name }}">@include('icon', ['name' => 'phone'])</a>
@if($whatsapp)<a class="action whatsapp" href="https://wa.me/{{ $whatsapp }}" target="_blank" rel="noopener noreferrer" data-tip="WhatsApp" aria-label="WhatsApp {{ $lead->name }}">@include('icon', ['name' => 'whatsapp'])</a>@endif
