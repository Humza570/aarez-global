<div class="contact-actions">
    <a class="button primary" href="mailto:{{ $lead->email }}">@include('icon', ['name' => 'mail']) Send email</a>
    <a class="button" href="tel:{{ preg_replace('/[^0-9+]/', '', $lead->phone) }}">@include('icon', ['name' => 'phone']) Call</a>
    @php($whatsapp = preg_match('/^\s*(\+|00)/', $lead->phone) ? preg_replace(['/\D/', '/^00/'], '', $lead->phone) : null)
    @if($whatsapp)<a class="button" href="https://wa.me/{{ $whatsapp }}" target="_blank" rel="noopener noreferrer">@include('icon', ['name' => 'whatsapp']) WhatsApp</a>@endif
</div>
<dl>
    <div><dt>Email</dt><dd><a href="mailto:{{ $lead->email }}">{{ $lead->email }}</a> <button type="button" class="copy" data-copy="{{ $lead->email }}" data-tip="Copy" aria-label="Copy email" hidden><span class="copy-idle">@include('icon', ['name' => 'copy'])</span><span class="copy-done">@include('icon', ['name' => 'check'])</span></button></dd></div>
    <div><dt>Phone / WhatsApp</dt><dd>{{ $lead->phone }} <button type="button" class="copy" data-copy="{{ $lead->phone }}" data-tip="Copy" aria-label="Copy phone number" hidden><span class="copy-idle">@include('icon', ['name' => 'copy'])</span><span class="copy-done">@include('icon', ['name' => 'check'])</span></button></dd></div>
    <div><dt>Service</dt><dd>{{ $lead->service }}</dd></div>
    <div><dt>Destination</dt><dd>{{ $lead->destination }}</dd></div>
    <div><dt>Country of residence</dt><dd>{{ $lead->residence }}</dd></div>
    <div><dt>Consent to contact</dt><dd>{{ $lead->consent ? 'Given' : 'Not given' }}</dd></div>
    @if($lead->type === 'assessment')
        <div><dt>Age</dt><dd>{{ $lead->age }}</dd></div>
        <div><dt>Education</dt><dd>{{ $lead->education }}</dd></div>
        <div class="wide"><dt>Professional experience</dt><dd>{{ $lead->experience }}</dd></div>
    @endif
    <div class="wide"><dt>Requirements</dt><dd>{{ $lead->requirements ?: 'No additional details supplied.' }}</dd></div>
</dl>
