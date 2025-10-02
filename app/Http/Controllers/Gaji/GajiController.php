<?php

namespace App\Http\Controllers\Gaji;

use App\Http\Controllers\Controller;
use App\Http\Requests\Gaji\StoreGajiRequest;
use App\Http\Requests\Gaji\UpdateGajiRequest;
use App\Http\Resources\Gaji\GajiResource;
use App\Models\Gaji;
use App\Models\Karyawan;
use App\Services\Gaji\GajiService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GajiController extends Controller
{
    protected GajiService $gajiService;

    public function __construct(GajiService $gajiService)
    {
        $this->gajiService = $gajiService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');
        $bulan = $request->query('bulan');
        $tahun = $request->query('tahun');

        $gajis = $this->gajiService->getAllGajis($perPage, $search, $bulan, $tahun);

        return Inertia::render('gaji/index', [
            'gajis' => [
                'data' => GajiResource::collection($gajis->getCollection())->resolve(),
                'links' => [
                    'first' => $gajis->url(1),
                    'last' => $gajis->url($gajis->lastPage()),
                    'prev' => $gajis->previousPageUrl(),
                    'next' => $gajis->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $gajis->currentPage(),
                    'from' => $gajis->firstItem(),
                    'last_page' => $gajis->lastPage(),
                    'path' => $gajis->path(),
                    'per_page' => $gajis->perPage(),
                    'to' => $gajis->lastItem(),
                    'total' => $gajis->total(),
                ],
            ],
            'filters' => [
                'search' => $search,
                'bulan' => $bulan,
                'tahun' => $tahun,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request): Response
    {
        $karyawanId = $request->query('karyawan_id');
        $karyawan = $karyawanId ? Karyawan::find($karyawanId) : null;

        return Inertia::render('gaji/create', [
            'karyawan' => $karyawan ? [
                'id' => $karyawan->id,
                'nama' => $karyawan->nama,
                'nip' => $karyawan->nip,
                'jabatan' => $karyawan->jabatan ? [
                    'nama' => $karyawan->jabatan->nama,
                    'gaji_pokok' => $karyawan->jabatan->gaji_pokok,
                ] : null,
            ] : null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreGajiRequest $request)
    {
        $gaji = $this->gajiService->createGaji($request->validated());

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Gaji berhasil ditambahkan',
                'data' => new GajiResource($gaji),
            ], 201);
        }

        return redirect()->route('gaji.index')->with('message', 'Gaji berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): Response
    {
        $gaji = $this->gajiService->getGajiById($id);

        if (!$gaji) {
            abort(404, 'Gaji tidak ditemukan');
        }

        return Inertia::render('gaji/show', [
            'gaji' => new GajiResource($gaji),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $gaji = $this->gajiService->getGajiById($id);

        if (!$gaji) {
            abort(404, 'Gaji tidak ditemukan');
        }

        return Inertia::render('gaji/edit', [
            'gaji' => new GajiResource($gaji),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateGajiRequest $request, int $id)
    {
        $gaji = $this->gajiService->updateGaji($id, $request->validated());

        if (!$gaji) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Gaji tidak ditemukan',
                ], 404);
            }

            return redirect()->route('gaji.index')->withErrors(['message' => 'Gaji tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Gaji berhasil diperbarui',
                'data' => new GajiResource($gaji),
            ]);
        }

        return redirect()->route('gaji.index')->with('message', 'Gaji berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $deleted = $this->gajiService->deleteGaji($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Gaji tidak ditemukan',
                ], 404);
            }

            return redirect()->route('gaji.index')->withErrors(['message' => 'Gaji tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Gaji berhasil dihapus',
            ]);
        }

        return redirect()->route('gaji.index')->with('message', 'Gaji berhasil dihapus');
    }

    /**
     * Mark gaji as paid
     */
    public function markAsPaid(int $id)
    {
        $gaji = $this->gajiService->markAsPaid($id);

        if (!$gaji) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Gaji tidak ditemukan',
                ], 404);
            }

            return redirect()->route('gaji.index')->withErrors(['message' => 'Gaji tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Gaji berhasil ditandai sebagai dibayar',
                'data' => new GajiResource($gaji),
            ]);
        }

        return redirect()->route('gaji.index')->with('message', 'Gaji berhasil ditandai sebagai dibayar');
    }

    /**
     * Generate gajis for all karyawans in a periode
     */
    public function generate(Request $request)
    {
        $request->validate([
            'periode' => 'required|string|date_format:Y-m',
            'karyawan_ids' => 'nullable|array',
            'karyawan_ids.*' => 'integer|exists:karyawans,id',
        ]);

        $result = $this->gajiService->generateGajisForPeriode(
            $request->periode,
            $request->input('karyawan_ids', [])
        );

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Gaji berhasil dihasilkan',
                'data' => $result,
            ]);
        }

        return redirect()->route('gaji.index')->with('message', 'Gaji berhasil dihasilkan');
    }

    /**
     * Get gaji by karyawan
     */
    public function byKaryawan(Request $request, int $karyawanId): Response
    {
        $perPage = $request->query('per_page', 10);
        $gajis = $this->gajiService->getGajisByKaryawanId($karyawanId, $perPage);

        return Inertia::render('gaji/by-karyawan', [
            'gajis' => [
                'data' => GajiResource::collection($gajis->getCollection())->resolve(),
                'links' => [
                    'first' => $gajis->url(1),
                    'last' => $gajis->url($gajis->lastPage()),
                    'prev' => $gajis->previousPageUrl(),
                    'next' => $gajis->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $gajis->currentPage(),
                    'from' => $gajis->firstItem(),
                    'last_page' => $gajis->lastPage(),
                    'path' => $gajis->path(),
                    'per_page' => $gajis->perPage(),
                    'to' => $gajis->lastItem(),
                    'total' => $gajis->total(),
                ],
            ],
            'karyawan' => Karyawan::find($karyawanId) ? [
                'id' => $karyawanId,
                'nama' => Karyawan::find($karyawanId)->nama,
                'nip' => Karyawan::find($karyawanId)->nip,
            ] : null,
        ]);
    }
}