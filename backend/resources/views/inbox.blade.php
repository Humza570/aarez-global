@extends('layout')
@section('title', $title)
@section('content')
<header class="pagehead">
    <div>
        <h1>{{ $title }}</h1>
        <p>{{ $type ? 'Enquiries submitted through the website.' : 'New and recent enquiries from the website.' }}</p>
    </div>
    @if($type)
        <div class="download-tools">
            <button class="button primary" type="button" data-dialog="export-dialog">@include('icon', ['name' => 'download']) Download CSV</button>
            <small>Last full or new export:
                @if($lastDownload)
                    <time>{{ \Illuminate\Support\Carbon::parse($lastDownload)->format('d M Y, H:i T') }}</time>
                @else
                    none yet
                @endif
            </small>
        </div>
        <dialog id="export-dialog" class="modal" aria-labelledby="export-title">
            <header class="dialog-head">
                <div>
                    <h2 id="export-title">Download enquiries</h2>
                    <p>Choose which records to include in the spreadsheet.</p>
                </div>
                <form method="dialog"><button class="button icon-button" type="submit" aria-label="Close download options" autofocus>@include('icon', ['name' => 'close'])</button></form>
            </header>
            <form class="export-options" action="{{ route('inbox.export.checkpoint', $type) }}" method="post">
                @csrf
                <button class="export-option" name="mode" value="new" type="submit">
                    <strong>Download new</strong>
                    <span>{{ $lastDownload ? 'Only enquiries received since your last export.' : 'All current enquiries will be included in your first export.' }}</span>
                </button>
                <button class="export-option" name="mode" value="all" type="submit">
                    <strong>Download all</strong>
                    <span>Every enquiry in this inbox, including previous exports.</span>
                </button>
                @if($filters)
                    <a class="button" href="{{ route('inbox.export', ['type' => $type, ...$filters]) }}">Download current filtered results</a>
                @endif
            </form>
        </dialog>
    @endif
</header>

@if(!$type)
    @include('dashboard-summary')
@endif

<section class="panel" aria-label="{{ $type ? $title : 'Recent enquiries' }}">
    @if(!$type)
        <div class="panel-head"><h2>Recent enquiries</h2></div>
    @else
        <form id="filters" method="get" action="{{ route('inbox', $type) }}" class="filters">
            <div class="search-field">
                <label class="sr-only" for="lead-query">Search enquiries</label>
                @include('icon', ['name' => 'search'])
                <input id="lead-query" type="search" name="q" value="{{ $filters['q'] ?? '' }}" maxlength="255" placeholder="Search name, email, phone, service or country">
            </div>
            <div class="filter-fields">
                <label>Service
                    <select name="service">
                        <option value="">All services</option>
                        @foreach($services as $service)
                            <option @selected(($filters['service'] ?? '') === $service)>{{ $service }}</option>
                        @endforeach
                    </select>
                </label>
                <label>Destination
                    <select name="destination">
                        <option value="">All destinations</option>
                        @foreach($destinations as $destination)
                            <option @selected(($filters['destination'] ?? '') === $destination)>{{ $destination }}</option>
                        @endforeach
                    </select>
                </label>
                <label>From date<input type="date" name="from" value="{{ $filters['from'] ?? '' }}"></label>
                <label>To date<input type="date" name="to" value="{{ $filters['to'] ?? '' }}"></label>
                <div class="filter-actions">
                    <button class="button primary" type="submit">@include('icon', ['name' => 'filter']) Apply filters</button>
                    @if($filters || $perPage !== 15)<a class="button quiet" href="{{ route('inbox', $type) }}">@include('icon', ['name' => 'clear']) Clear</a>@endif
                </div>
            </div>
        </form>
    @endif

    @if($leads->isEmpty())
        <div class="empty">
            <span class="empty-icon">@include('icon', ['name' => 'inbox'])</span>
            <strong>{{ !empty($filters) ? 'No enquiries match your filters' : 'No enquiries yet' }}</strong>
            <p>{{ !empty($filters) ? 'Try a different search term or a wider date range.' : 'New website enquiries will appear here.' }}</p>
            @if(!empty($filters))<a class="button" href="{{ route('inbox', $type) }}">Clear filters</a>@endif
        </div>
    @else
        <div class="table-wrap">
            <table>
                <thead><tr>
                    <th scope="col" class="col-index">No.</th>
                    <th scope="col">Name</th>
                    @if(!$type)<th scope="col">Type</th>@endif
                    <th scope="col">Service</th>
                    <th scope="col">Destination</th>
                    <th scope="col">Received</th>
                    <th scope="col">Actions</th>
                </tr></thead>
                <tbody>
                @foreach($leads as $lead)
                    <tr data-row="lead-dialog-{{ $lead->id }}">
                        <td class="col-index">{{ $type ? $leads->firstItem() + $loop->index : $loop->iteration }}</td>
                        <td class="col-name">
                            <span class="person">
                                <span class="avatar {{ $lead->type }}" aria-hidden="true">{{ mb_strtoupper(mb_substr($lead->name, 0, 1)) }}</span>
                                <span>
                                    <a class="lead-name" href="{{ route('leads.show', $lead) }}" data-dialog="lead-dialog-{{ $lead->id }}">{{ $lead->name }}</a>
                                    @if($lead->created_at->gt(now()->subDay()))<span class="new-tag">New</span>@endif
                                    <small>{{ $lead->email }}</small>
                                </span>
                            </span>
                        </td>
                        @if(!$type)<td data-label="Type"><span class="badge {{ $lead->type }}">{{ $lead->type === 'assessment' ? 'Assessment' : 'Consultation' }}</span></td>@endif
                        <td data-label="Service">{{ $lead->service }}</td>
                        <td data-label="Destination">{{ $lead->destination }}</td>
                        <td data-label="Received"><time datetime="{{ $lead->created_at->toAtomString() }}">{{ $lead->created_at->format('d M Y') }}<small>{{ $lead->created_at->format('H:i T') }}</small></time></td>
                        <td class="col-action">
                            <div class="row-actions">
                                <a class="action view-lead" href="{{ route('leads.show', $lead) }}" data-dialog="lead-dialog-{{ $lead->id }}" data-tip="View" aria-label="View enquiry from {{ $lead->name }}">@include('icon', ['name' => 'view'])</a>
                                @include('contact-icons')
                            </div>
                            <dialog id="lead-dialog-{{ $lead->id }}" class="drawer" aria-labelledby="lead-title-{{ $lead->id }}">
                                <header class="dialog-head">
                                    <div>
                                        <h2 id="lead-title-{{ $lead->id }}">{{ $lead->name }}</h2>
                                        <p>{{ $lead->type === 'assessment' ? 'Eligibility assessment' : 'Consultation request' }}, {{ $lead->created_at->format('d M Y, H:i T') }}</p>
                                    </div>
                                    <form method="dialog"><button type="submit" class="button icon-button" aria-label="Close enquiry details" autofocus>@include('icon', ['name' => 'close'])</button></form>
                                </header>
                                <div class="dialog-body">@include('lead-fields')</div>
                            </dialog>
                        </td>
                    </tr>
                @endforeach
                </tbody>
            </table>
        </div>
    @endif

    @if($type && ($leads->total() || $leads->currentPage() > 1))
        <nav class="pager" aria-label="Inbox pages">
            <span>{{ $leads->firstItem() ?? 0 }}–{{ $leads->lastItem() ?? 0 }} of {{ $leads->total() }} enquiries</span>
            <label class="rows">Rows
                <select name="per_page" form="filters" data-autosubmit>
                    @foreach([15, 30, 50] as $size)
                        <option value="{{ $size }}" @selected($perPage === $size)>{{ $size }}</option>
                    @endforeach
                </select>
            </label>
            <div class="pager-controls">
                @if($leads->previousPageUrl()) <a class="button" href="{{ $leads->previousPageUrl() }}">@include('icon', ['name' => 'prev']) Previous</a> @endif
                <span>Page {{ $leads->currentPage() }} of {{ $leads->lastPage() }}</span>
                @if($leads->nextPageUrl()) <a class="button" href="{{ $leads->nextPageUrl() }}">Next @include('icon', ['name' => 'next'])</a> @endif
            </div>
        </nav>
    @endif
</section>
@endsection
