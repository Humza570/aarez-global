<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\StreamedResponse;

class InboxController
{
    public function index()
    {
        $today = now()->startOfDay();
        $byDay = Lead::where('created_at', '>=', $today->copy()->subDays(13))
            ->selectRaw('DATE(created_at) as day, type, count(*) as total')
            ->groupByRaw('DATE(created_at), type')
            ->toBase()->get()->groupBy('day');
        $daily = collect(range(13, 0))->map(function (int $ago) use ($today, $byDay) {
            $date = $today->copy()->subDays($ago);
            $totals = $byDay->get($date->toDateString(), collect())->pluck('total', 'type');

            return ['date' => $date, 'consultation' => (int) $totals->get('consultation', 0), 'assessment' => (int) $totals->get('assessment', 0)];
        });
        $sum = fn ($days) => $days->sum(fn (array $day) => $day['consultation'] + $day['assessment']);
        $top = fn (string $column) => Lead::query()->selectRaw($column.', count(*) as total')
            ->groupBy($column)->orderByDesc('total')->orderBy($column)->limit(5)->pluck('total', $column);

        return view('inbox', [
            'counts' => Lead::query()->selectRaw('type, count(*) as total')->groupBy('type')->pluck('total', 'type'),
            'daily' => $daily,
            'week' => $sum($daily->slice(7)),
            'previousWeek' => $sum($daily->slice(0, 7)),
            'topServices' => $top('service'),
            'topDestinations' => $top('destination'),
            'leads' => Lead::latest()->orderByDesc('id')->limit(6)->get(),
            'title' => 'Dashboard',
            'type' => null,
        ]);
    }

    public function list(Request $request, string $type)
    {
        $filters = $this->filters($request);
        $perPage = $request->integer('per_page', 15);
        $perPage = in_array($perPage, [15, 30, 50], true) ? $perPage : 15;
        $leads = $this->filteredLeads($type, $filters)
            ->latest()->orderByDesc('id')->paginate($perPage)->appends([...$filters, 'per_page' => $perPage]);
        $options = Lead::where('type', $type);

        return view('inbox', [
            'title' => $type === 'assessment' ? 'Eligibility Assessments' : 'Consultations',
            'type' => $type,
            'filters' => $filters,
            'lastDownload' => $this->checkpoint($request, $type)?->downloaded_at,
            'perPage' => $perPage,
            'services' => (clone $options)->distinct()->orderBy('service')->pluck('service'),
            'destinations' => $options->distinct()->orderBy('destination')->pluck('destination'),
            'leads' => $leads,
        ]);
    }

    public function export(Request $request, string $type): StreamedResponse
    {
        return $this->download($type, function ($output) use ($request, $type) {
            $this->writeCsv($output, $this->filteredLeads($type, $this->filters($request)));
        });
    }

    public function checkpointExport(Request $request, string $type): StreamedResponse
    {
        $mode = $request->validate(['mode' => 'required|in:new,all'])['mode'];

        return $this->download($type, function ($output) use ($request, $type, $mode) {
            DB::transaction(function () use ($output, $request, $type, $mode) {
                $userId = $request->user()->id;
                User::whereKey($userId)->lockForUpdate()->firstOrFail();
                $checkpoint = $this->checkpoint($request, $type);
                $lastId = (int) ($checkpoint?->last_lead_id ?? 0);
                $query = Lead::where('type', $type);
                $upperId = max($lastId, (int) (clone $query)->max('id'));
                $query->where('id', '<=', $upperId);
                if ($mode === 'new') {
                    $query->where('id', '>', $lastId);
                }
                $this->writeCsv($output, $query);
                DB::table('lead_export_checkpoints')->updateOrInsert(
                    ['user_id' => $userId, 'type' => $type],
                    ['last_lead_id' => $upperId, 'downloaded_at' => now()]
                );
            });
        });
    }

    private function checkpoint(Request $request, string $type): ?object
    {
        return DB::table('lead_export_checkpoints')
            ->where('user_id', $request->user()->id)
            ->where('type', $type)
            ->first();
    }

    private function download(string $type, callable $prepare): StreamedResponse
    {
        $file = tmpfile();
        abort_if($file === false, 500, 'Could not prepare the download.');

        try {
            $prepare($file);
            rewind($file);
        } catch (\Throwable $exception) {
            fclose($file);
            throw $exception;
        }

        return response()->streamDownload(function () use ($file) {
            try {
                fpassthru($file);
            } finally {
                fclose($file);
            }
        }, $type.'-enquiries.csv', [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Cache-Control' => 'private, no-store',
        ]);
    }

    private function writeCsv($output, Builder $query): void
    {
        $write = static function (array $fields) use ($output): void {
            if (fputcsv($output, $fields, escape: '') === false) {
                throw new \RuntimeException('Could not write the CSV.');
            }
        };
        if (fwrite($output, "\xEF\xBB\xBF") !== 3) {
            throw new \RuntimeException('Could not write the CSV.');
        }

        $write([
            'ID', 'Type', 'Full name', 'Email', 'Phone / WhatsApp', 'Country of residence',
            'Service', 'Preferred destination', 'Age', 'Education', 'Professional experience',
            'Requirements', 'Consent to contact', 'Received ('.config('app.timezone').')',
        ]);

        foreach ($query->lazyByIdDesc() as $lead) {
            $fields = [
                $lead->id, $lead->type, $lead->name, $lead->email, $lead->phone,
                $lead->residence, $lead->service, $lead->destination, $lead->age,
                $lead->education, $lead->experience, $lead->requirements,
                $lead->consent ? 'Yes' : 'No', $lead->created_at->toIso8601String(),
            ];
            $write(array_map(
                fn ($value) => is_string($value) && preg_match('/^(?:[\t\r\n]|\s*[=+\-@])/u', $value) ? "'".$value : $value,
                $fields
            ));
        }
    }

    public function show(Lead $lead)
    {
        return view('lead', ['lead' => $lead]);
    }

    private function filters(Request $request): array
    {
        $filters = [];
        foreach (['q' => 255, 'service' => 255, 'destination' => 255, 'from' => 10, 'to' => 10] as $key => $limit) {
            $value = $request->query($key);
            if (!is_string($value) || trim($value) === '') {
                continue;
            }
            $value = mb_substr(trim($value), 0, $limit);
            if (in_array($key, ['from', 'to'], true) && Validator::make(['date' => $value], ['date' => 'date_format:Y-m-d'])->fails()) {
                continue;
            }
            $filters[$key] = $value;
        }

        return $filters;
    }

    private function filteredLeads(string $type, array $filters): Builder
    {
        $query = Lead::where('type', $type);

        if (isset($filters['q'])) {
            $term = '%'.$filters['q'].'%';
            $query->where(function (Builder $search) use ($term) {
                $search->whereLike('name', $term)
                    ->orWhereLike('email', $term)
                    ->orWhereLike('phone', $term)
                    ->orWhereLike('service', $term)
                    ->orWhereLike('destination', $term)
                    ->orWhereLike('residence', $term);
            });
        }

        foreach (['service', 'destination'] as $field) {
            if (isset($filters[$field])) {
                $query->where($field, $filters[$field]);
            }
        }

        if (isset($filters['from'])) {
            $query->where('created_at', '>=', $filters['from'].' 00:00:00');
        }
        if (isset($filters['to'])) {
            $query->where('created_at', '<=', $filters['to'].' 23:59:59');
        }

        return $query;
    }
}
