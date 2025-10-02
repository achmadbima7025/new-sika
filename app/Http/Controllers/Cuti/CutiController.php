<?php

namespace App\Http\Controllers\Cuti;

use App\Http\Controllers\Controller;
use App\Http\Requests\Cuti\StoreCutiRequest;
use App\Http\Requests\Cuti\UpdateCutiRequest;
use App\Http\Resources\Cuti\CutiResource;
use App\Models\Cuti;
use App\Models\Karyawan;
use App\Services\Cuti\CutiService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CutiController extends Controller
{
    protected CutiService $cutiService;

    public function __construct(CutiService $cutiService)
    {
        $this->cutiService = $cutiService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');
        $status = $request->query('status');
        $jenis = $request->query('jenis');
        $tanggalMulai = $request->query('tanggal_mulai');
        $tanggalSelesai = $request->query('tanggal_selesai');

        $cutis = $this->cutiService->getAllCutis($perPage, $search, $status, $jenis, $tanggalMulai, $tanggalSelesai);

        return Inertia::render('cuti/index', [
            'cutis' => [
                'data' => CutiResource::collection($cutis->getCollection())->resolve(),
                'links' => [
                    'first' => $cutis->url(1),
                    'last' => $cutis->url($cutis->lastPage()),
                    'prev' => $cutis->previousPageUrl(),
                    'next' => $cutis->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $cutis->currentPage(),
                    'from' => $cutis->firstItem(),
                    'last_page' => $cutis->lastPage(),
                    'path' => $cutis->path(),
                    'per_page' => $cutis->perPage(),
                    'to' => $cutis->lastItem(),
                    'total' => $cutis->total(),
                ],
            ],
            'filters' => [
                'search' => $search,
                'status' => $status,
                'jenis' => $jenis,
                'tanggal_mulai' => $tanggalMulai,
                'tanggal_selesai' => $tanggalSelesai,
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

        return Inertia::render('cuti/create', [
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
    public function store(StoreCutiRequest $request)
    {
        try {
            $cuti = $this->cutiService->createCuti($request->validated());

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti berhasil ditambahkan',
                    'data' => new CutiResource($cuti),
                ], 201);
            }

            return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil ditambahkan');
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
        $cuti = $this->cutiService->getCutiById($id);

        if (!$cuti) {
            abort(404, 'Pengajuan cuti tidak ditemukan');
        }

        return Inertia::render('cuti/show', [
            'cuti' => new CutiResource($cuti),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $cuti = $this->cutiService->getCutiById($id);

        if (!$cuti) {
            abort(404, 'Pengajuan cuti tidak ditemukan');
        }

        return Inertia::render('cuti/edit', [
            'cuti' => new CutiResource($cuti),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCutiRequest $request, int $id)
    {
        try {
            $cuti = $this->cutiService->updateCuti($id, $request->validated());

            if (!$cuti) {
                if (request()->wantsJson()) {
                    return response()->json([
                        'message' => 'Pengajuan cuti tidak ditemukan',
                    ], 404);
                }

                return redirect()->route('cuti.index')->withErrors(['message' => 'Pengajuan cuti tidak ditemukan']);
            }

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti berhasil diperbarui',
                    'data' => new CutiResource($cuti),
                ]);
            }

            return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil diperbarui');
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
        $deleted = $this->cutiService->deleteCuti($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti tidak ditemukan',
                ], 404);
            }

            return redirect()->route('cuti.index')->withErrors(['message' => 'Pengajuan cuti tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Pengajuan cuti berhasil dihapus',
            ]);
        }

        return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil dihapus');
    }

    /**
     * Approve a cuti request
     */
    public function approve(int $id, Request $request)
    {
        $request->validate([
            'catatan' => 'nullable|string|max:500',
        ]);

        try {
            $cuti = $this->cutiService->approveCuti($id, auth()->id(), $request->catatan);

            if (!$cuti) {
                if (request()->wantsJson()) {
                    return response()->json([
                        'message' => 'Pengajuan cuti tidak ditemukan',
                    ], 404);
                }

                return redirect()->route('cuti.index')->withErrors(['message' => 'Pengajuan cuti tidak ditemukan']);
            }

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti berhasil disetujui',
                    'data' => new CutiResource($cuti),
                ]);
            }

            return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil disetujui');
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
     * Reject a cuti request
     */
    public function reject(int $id, Request $request)
    {
        $request->validate([
            'catatan_penolakan' => 'required|string|max:500',
        ]);

        try {
            $cuti = $this->cutiService->rejectCuti($id, auth()->id(), $request->catatan_penolakan);

            if (!$cuti) {
                if (request()->wantsJson()) {
                    return response()->json([
                        'message' => 'Pengajuan cuti tidak ditemukan',
                    ], 404);
                }

                return redirect()->route('cuti.index')->withErrors(['message' => 'Pengajuan cuti tidak ditemukan']);
            }

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti berhasil ditolak',
                    'data' => new CutiResource($cuti),
                ]);
            }

            return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil ditolak');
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
     * Cancel a cuti request
     */
    public function cancel(int $id)
    {
        try {
            $cuti = $this->cutiService->cancelCuti($id);

            if (!$cuti) {
                if (request()->wantsJson()) {
                    return response()->json([
                        'message' => 'Pengajuan cuti tidak ditemukan',
                    ], 404);
                }

                return redirect()->route('cuti.index')->withErrors(['message' => 'Pengajuan cuti tidak ditemukan']);
            }

            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Pengajuan cuti berhasil dibatalkan',
                    'data' => new CutiResource($cuti),
                ]);
            }

            return redirect()->route('cuti.index')->with('message', 'Pengajuan cuti berhasil dibatalkan');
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
     * Get cuti by karyawan
     */
    public function byKaryawan(Request $request, int $karyawanId): Response
    {
        $perPage = $request->query('per_page', 10);
        $status = $request->query('status');
        
        $cutis = $this->cutiService->getCutisByKaryawanId($karyawanId, $perPage, $status);

        return Inertia::render('cuti/by-karyawan', [
            'cutis' => [
                'data' => CutiResource::collection($cutis->getCollection())->resolve(),
                'links' => [
                    'first' => $cutis->url(1),
                    'last' => $cutis->url($cutis->lastPage()),
                    'prev' => $cutis->previousPageUrl(),
                    'next' => $cutis->nextPageUrl(),
                ],
                'meta' => [
                    'current_page' => $cutis->currentPage(),
                    'from' => $cutis->firstItem(),
                    'last_page' => $cutis->lastPage(),
                    'path' => $cutis->path(),
                    'per_page' => $cutis->perPage(),
                    'to' => $cutis->lastItem(),
                    'total' => $cutis->total(),
                ],
            ],
            'karyawan' => Karyawan::find($karyawanId) ? [
                'id' => $karyawanId,
                'nama' => Karyawan::find($karyawanId)->nama,
                'nip' => Karyawan::find($karyawanId)->nip,
            ] : null,
            'filters' => [
                'status' => $status,
            ],
        ]);
    }

    /**
     * Import cuti data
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
                'message' => 'Import cuti berhasil',
                'data' => [
                    'imported' => 0,
                    'updated' => 0,
                    'skipped' => 0,
                    'errors' => [],
                ],
            ]);
        }

        return redirect()->route('cuti.index')->with('message', 'Import cuti berhasil');
    }
}