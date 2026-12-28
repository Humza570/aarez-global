@extends('layout')
@section('title', 'Sign in')
@section('content')
<main class="login">
    <div class="login-intro">
        <div>
            <h1>Every enquiry, in one place.</h1>
            <p>Review consultation requests and eligibility assessments from the Aarez Global website.</p>
        </div>
    </div>
    <section class="login-panel" aria-labelledby="signin">
        <div class="login-form">
            <img src="{{ asset('aarez-logo.png') }}" alt="Aarez Global">
            <h2 id="signin">Sign in to the Lead Inbox</h2>
            <form method="post" action="{{ route('login') }}">
                @csrf
                @if($errors->any())
                    <p role="alert" class="error">{{ $errors->first() }}</p>
                @endif
                <label>Email address <input name="email" type="email" value="{{ old('email') }}" required autocomplete="username"></label>
                <label for="password">Password</label>
                <span class="password-field">
                    <input id="password" name="password" type="password" required autocomplete="current-password">
                    <button type="button" class="reveal" data-reveal="password" aria-label="Show password" aria-pressed="false"><span class="show-icon">@include('icon', ['name' => 'view'])</span><span class="hide-icon">@include('icon', ['name' => 'hide'])</span></button>
                </span>
                <button class="button primary" type="submit">@include('icon', ['name' => 'login']) Sign in</button>
            </form>
        </div>
    </section>
</main>
@endsection
