<?php

namespace App\Http\Controllers\Kehadiran;

use App\Http\Controllers\Controller;
use App\Http\Requests\Kehadiran\StoreKehadiranRequest;
use App\Http\Requests\Kehadiran\UpdateKehadiranRequest;
use App\Http\Resources\Kehadiran\KehadiranResource;
use App\Models\Kehadiran;
use App\Models\Karyawan;
use App\Services\Kehadiran\KehadiranService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KehadiranController extends Controller
{
    protected KehadiranService $kehadiranService;

    public function __construct(KehadiranService $kehadiranService)
    {
        $this->kehadiranService = $kehadiranService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');
        $tanggal = $request->query('tanggal');
        $bulan = $request->query('bulan');
        $tahun = $request->query('tahun');
        $status = $request->query('status');

        $kehadirans = $this->kehadiranService->getAllKehadirans($perPage, $search, $tanggal, $bulan, $tahun, $status);

        return Inertia::render('kehadiran/index', [
            'kehadirans' => [
                'data' => KehadiranResource::collection($kehadirans->getCollection())->resolve(),
                'links' => [
                    'first' => $kehadirans->url(1),
                    'last' => $kehadirans->url($kehadirans->lastPage()),
                    'prev' => $kehadirans->previousPageUrl(),
                    'next' => $kehadirans->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $kehadirans->currentPage(),
                    'from' => $kehadirans->firstItem(),
                    'last_page' => $kehadirans->lastPage(),
                    'path' => $kehadirans->path(),
                    'per_page' => $kehadirans->perPage(),
                    'to' => $kehadirans->lastItem(),
                    'total' => $kehadirans->total(),
                ],
            ],
            'filters' => [
                'search' => $search,
                'tanggal' => $tanggal,
                'bulan' => $bulan,
                'tahun' => $tahun,
                'status' => $status,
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

        return Inertia::render('kehadiran/create', [
            'karyawan' => $karyawan ? [
                'id' => $karyawan->id,
                'nama' => $karyawan->nama,
                'nip' => $karyawan->nip,
                'jabatan' => $karyawan->jabatan ? [
                    'nama' => $karyawan->jabatan->nama,
                ] : null,
            ] : null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreKehadiranRequest $request)
    {
        try {
            $kehadiran = $this->kehadiranService->createKehadiran($request->validated());

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Kehadiran berhasil ditambahkan',
                    'data' => new KehadiranResource($kehadiran),
                ], 201);
            }

            return redirect()->route('kehadiran.index')->with('message', 'Kehadiran berhasil ditambahkan');
        } catch (\Exception $e) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => $e->getMessage(),
                ], 422);
            }

            return redirect()->back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): Response
    {
        $kehadiran = $this->kehadiranService->getKehadiranById($id);

        if (!$kehadiran) {
            abort(404, 'Kehadiran tidak ditemukan');
        }

        return Inertia::render('kehadiran/show', [
            'kehadiran' => new KehadiranResource($kehadiran),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $kehadiran = $this->kehadiranService->getKehadiranById($id);

        if (!$kehadiran) {
            abort(404, 'Kehadiran tidak ditemukan');
        }

        return Inertia::render('kehadiran/edit', [
            'kehadiran' => new KehadiranResource($kehadiran),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateKehadiranRequest $request, int $id)
    {
        try {
            $kehadiran = $this->kehadiranService->updateKehadiran($id, $request->validated());

            if (!$kehadiran) {
                if (request()->wantsJson()) {
                    return response()->json([
                        'message' => 'Kehadiran tidak ditemukan',
                    ], 404);
                }

                return redirect()->route('kehadiran.index')->withErrors(['message' => 'Kehadiran tidak ditemukan']);
            }

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Kehadiran berhasil diperbarui',
                    'data' => new KehadiranResource($kehadiran),
                ]);
            }

            return redirect()->route('kehadiran.index')->with('message', 'Kehadiran berhasil diperbarui');
        } catch (\Exception $e) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => $e->getMessage(),
                ], 422);
            }

            return redirect()->back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $deleted = $this->kehadiranService->deleteKehadiran($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Kehadiran tidak ditemukan',
                ], 404);
            }

            return redirect()->route('kehadiran.index')->withErrors(['message' => 'Kehadiran tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Kehadiran berhasil dihapus',
            ]);
        }

        return redirect()->route('kehadiran.index')->with('message', 'Kehadiran berhasil dihapus');
    }

    /**
     * Generate kehadirans for all karyawans in a date
     */
    public function generate(Request $request)
    {
        $request->validate([
            'tanggal' => 'required|date',
            'karyawan_ids' => 'nullable|array',
            'karyawan_ids.*' => 'integer|exists:karyawans,id',
            'status' => 'nullable|in:Hadir,Izin,Sakit,Alpa,Cuti',
        ]);

        $result = $this->kehadiranService->generateKehadiransForDate(
            $request->tanggal,
            $request->input('karyawan_ids', []),
            $request->input('status', 'Alpa')
        );

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Kehadiran berhasil dihasilkan',
                'data' => $result,
            ]);
        }

        return redirect()->route('kehadiran.index')->with('message', 'Kehadiran berhasil dihasilkan');
    }

    /**
     * Get kehadiran by karyawan
     */
    public function byKaryawan(Request $request, int $karyawanId): Response
    {
        $perPage = $request->query('per_page', 10);
        $bulan = $request->query('bulan');
        $tahun = $request->query('tahun');
        
        $kehadirans = $this->kehadiranService->getKehadiransByKaryawanId($karyawanId, $perPage, $bulan, $tahun);

        return Inertia::render('kehadiran/by-karyawan', [
            'kehadirans' => [
                'data' => KehadiranResource::collection($kehadirans->getCollection())->resolve(),
                'links' => [
                    'first' => $kehadirans->url(1),
                    'last' => $kehadirans->url($kehadirans->lastPage()),
                    'prev' => $kehadirans->previousPageUrl(),
                    'next' => $kehadirans->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $kehadirans->currentPage(),
                    'from' => $kehadirans->firstItem(),
                    'last_page' => $kehadirans->lastPage(),
                    'path' => $kehadirans->path(),
                    'per_page' => $kehadirans->perPage(),
                    'to' => $kehadirans->lastItem(),
                    'total' => $kehadirans->total(),
                ],
            ],
            'karyawan' => Karyawan::find($karyawanId) ? [
                'id' => $karyawanId,
                'nama' => Karyawan::find($karyawanId)->nama,
                'nip' => Karyawan::find($karyawanId)->nip,
            ] : null,
            'filters' => [
                'bulan' => $bulan,
                'tahun' => $tahun,
            ],
        ]);
    }

    /**
     * Import kehadiran data
     */
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,xlsx,xls',
        ]);

        // TODO: Implement file import logic
        // For now, we'll return a placeholder response
        
        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Import kehadiran berhasil',
                'data' => [
                    'imported' => 0,
                    'updated' => 0,
                    'skipped' => 0,
                    'errors' => [],
                ],
            ]);
        }

        return redirect()->route('kehadiran.index')->with('message', 'Import kehadiran berhasil');
    }
}