<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Throwable;

class LeadIntakeController
{
    public function __invoke(Request $request): JsonResponse
    {
        $token = config('services.leads.token');
        abort_unless(is_string($token) && $token !== '' && hash_equals($token, $request->bearerToken() ?? ''), 401);

        $assessment = $request->input('type') === 'assessment';
        $data = $request->validate([
            'type' => ['required', Rule::in(['consultation', 'assessment'])],
            'name' => 'required|string|max:255',
            'email' => 'required|email:rfc|max:255',
            'phone' => 'required|string|max:80',
            'service' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'residence' => 'required|string|max:255',
            'age' => [Rule::requiredIf($assessment), 'nullable', 'integer', 'between:16,120'],
            'education' => [Rule::requiredIf($assessment), 'nullable', 'string', 'max:255'],
            'experience' => [Rule::requiredIf($assessment), 'nullable', 'string', 'max:2000'],
            'requirements' => 'nullable|string|max:2000',
            'consent' => 'required|accepted',
        ]);

        if (!$assessment) {
            unset($data['age'], $data['education'], $data['experience']);
        }
        $data['consent'] = true;
        $lead = Lead::create($data);

        if (config('services.leads.send_receipt')) {
            try {
                Mail::raw(
                    'Thank you for contacting Aarez Global. Your enquiry has been received. Our team will get in touch with you shortly.',
                    fn ($message) => $message->to($lead->email)->subject('Aarez Global received your enquiry')
                );
            } catch (Throwable $exception) {
                logger()->warning('Lead receipt could not be sent.', ['lead_id' => $lead->id, 'exception_type' => $exception::class]);
            }
        }

        return response()->json(['ok' => true, 'reference' => $lead->id], 201);
    }
}
