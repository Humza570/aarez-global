@extends('layout')
@section('title', 'Enquiry details')
@section('content')
<a class="back" href="{{ route('inbox', $lead->type) }}">@include('icon', ['name' => 'back']) Back to {{ $lead->type === 'assessment' ? 'assessments' : 'consultations' }}</a>
<header class="pagehead">
    <div>
        <h1>{{ $lead->name }}</h1>
        <p>{{ $lead->type === 'assessment' ? 'Eligibility assessment' : 'Consultation request' }}, {{ $lead->created_at->format('d M Y, H:i T') }}</p>
    </div>
</header>
<section class="panel detail" aria-label="Enquiry details">
    @include('lead-fields')
</section>
@endsection
