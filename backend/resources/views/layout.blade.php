<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex,nofollow">
    <meta name="theme-color" content="#142c64">
    <title>@yield('title', 'Lead Inbox') | Aarez Global</title>
    <link rel="stylesheet" href="{{ asset('inbox.css') }}?v=7">
    <script src="{{ asset('inbox.js') }}?v=7" defer></script>
</head>
<body>
@auth
@php
    $openLead = request()->route('lead');
    $section = request()->route('type') ?? ($openLead instanceof \App\Models\Lead ? $openLead->type : null);
@endphp
<a class="skip" href="#content">Skip to content</a>
<div class="shell">
    <aside class="sidebar">
        <a href="{{ route('dashboard') }}" class="brand"><img src="{{ asset('aarez-logo.png') }}" alt="Aarez Global"></a>
        <nav aria-label="Lead inbox">
            <a href="{{ route('dashboard') }}" @if(request()->routeIs('dashboard')) aria-current="page" @endif>@include('icon', ['name' => 'home']) <span>Dashboard</span></a>
            <a href="{{ route('inbox', 'consultation') }}" @if($section === 'consultation') aria-current="page" @endif>@include('icon', ['name' => 'chat']) <span>Consultations</span></a>
            <a href="{{ route('inbox', 'assessment') }}" @if($section === 'assessment') aria-current="page" @endif>@include('icon', ['name' => 'clipboard']) <span>Eligibility<span class="long"> assessments</span></span></a>
        </nav>
        <div class="account">
            <span class="avatar" aria-hidden="true">AG</span>
            <span class="account-name"><strong>{{ auth()->user()->name }}</strong><small>{{ auth()->user()->email }}</small></span>
            <form method="post" action="{{ route('logout') }}">
                @csrf
                <button class="signout" type="submit" title="Sign out" aria-label="Sign out">@include('icon', ['name' => 'out'])</button>
            </form>
        </div>
    </aside>
    <main class="workspace" id="content">@yield('content')</main>
</div>
@else
    @yield('content')
@endauth
</body>
</html>
