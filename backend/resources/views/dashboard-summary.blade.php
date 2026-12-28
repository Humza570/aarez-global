@php($change = $week - $previousWeek)
<div class="stats">
    <div class="stat stat-total"><span>@include('icon', ['name' => 'users']) Total enquiries</span><strong>{{ number_format($counts->sum()) }}</strong><small>All time</small></div>
    <div class="stat"><span>@include('icon', ['name' => 'calendar']) Last 7 days</span><strong>{{ number_format($week) }}</strong><small>{{ $change === 0 ? 'Same as the 7 days before' : abs($change).($change > 0 ? ' more' : ' fewer').' than the 7 days before' }}</small></div>
    <a class="stat" href="{{ route('inbox', 'consultation') }}"><span>@include('icon', ['name' => 'chat']) Consultations</span><strong>{{ number_format($counts->get('consultation', 0)) }}</strong><small>Open inbox @include('icon', ['name' => 'next'])</small></a>
    <a class="stat" href="{{ route('inbox', 'assessment') }}"><span>@include('icon', ['name' => 'clipboard']) Assessments</span><strong>{{ number_format($counts->get('assessment', 0)) }}</strong><small>Open inbox @include('icon', ['name' => 'next'])</small></a>
</div>

@php($peak = max(4, (int) ceil($daily->max(fn ($day) => $day['consultation'] + $day['assessment']) / 4) * 4))
<div class="insights">
    <section class="panel card chart-card" aria-labelledby="chart-title">
        <div class="card-head">
            <h2 id="chart-title">Enquiries, last 14 days</h2>
            <ul class="legend">
                <li><i class="key consultation"></i>Consultations</li>
                <li><i class="key assessment"></i>Assessments</li>
            </ul>
        </div>
        <div class="chart">
            <div class="y-axis" aria-hidden="true"><span>{{ $peak }}</span><span>{{ $peak / 2 }}</span><span>0</span></div>
            <div class="columns">
                @foreach($daily as $day)
                    <div class="column" tabindex="0" aria-label="{{ $day['date']->format('d M') }}: {{ $day['consultation'] }} consultations, {{ $day['assessment'] }} assessments">
                        <div class="bars">
                            @if($day['assessment'])<span class="bar assessment" style="height: {{ $day['assessment'] / $peak * 100 }}%"></span>@endif
                            @if($day['consultation'])<span class="bar consultation" style="height: {{ $day['consultation'] / $peak * 100 }}%"></span>@endif
                        </div>
                        <span class="day" aria-hidden="true">{{ $day['date']->format('j') }}</span>
                        <span class="tooltip" aria-hidden="true"><b>{{ $day['date']->format('D, d M') }}</b>Consultations: {{ $day['consultation'] }}<br>Assessments: {{ $day['assessment'] }}</span>
                    </div>
                @endforeach
            </div>
        </div>
    </section>
    @foreach(['Top services' => $topServices, 'Top destinations' => $topDestinations] as $heading => $rows)
        <section class="panel card" aria-label="{{ $heading }}">
            <div class="card-head"><h2>{{ $heading }}</h2></div>
            @forelse($rows as $label => $total)
                <div class="rank">
                    <span>{{ $label }}</span><b>{{ $total }}</b>
                    <i><i style="width: {{ $total / max(1, $rows->max()) * 100 }}%"></i></i>
                </div>
            @empty
                <p class="muted">No enquiries yet.</p>
            @endforelse
        </section>
    @endforeach
</div>
