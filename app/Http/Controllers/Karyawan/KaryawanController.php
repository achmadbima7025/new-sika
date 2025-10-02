<?php

namespace App\Http\Controllers\Karyawan;

use App\Http\Controllers\Controller;
use App\Http\Resources\Karyawan\KaryawanResource;
use App\Http\Resources\Kontrak\KontrakResource;
use App\Http\Resources\Pendidikan\PendidikanResource;
use App\Http\Resources\Keluarga\KeluargaResource;
use App\Models\Kontrak;
use App\Models\Pendidikan;
use App\Models\Keluarga;
use App\Services\Karyawan\KaryawanService;
use App\Http\Requests\Karyawan\StoreKaryawanRequest;
use App\Http\Requests\Karyawan\UpdateKaryawanRequest;
use App\Http\Requests\Kontrak\StoreKontrakRequest;
use App\Http\Requests\Kontrak\UpdateKontrakRequest;
use App\Http\Requests\Pendidikan\StorePendidikanRequest;
use App\Http\Requests\Pendidikan\UpdatePendidikanRequest;
use App\Http\Requests\Keluarga\StoreKeluargaRequest;
use App\Http\Requests\Keluarga\UpdateKeluargaRequest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class KaryawanController extends Controller
{
    protected KaryawanService $karyawanService;

    public function __construct(KaryawanService $karyawanService)
    {
        $this->karyawanService = $karyawanService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $karyawans = $this->karyawanService->getAllKaryawan($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($karyawans->getCollection() as $karyawan) {
            $resourceArray[] = (new KaryawanResource($karyawan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $karyawans->url(1),
                'last' => $karyawans->url($karyawans->lastPage()),
                'prev' => $karyawans->previousPageUrl(),
                'next' => $karyawans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $karyawans->currentPage(),
                'from' => $karyawans->firstItem(),
                'last_page' => $karyawans->lastPage(),
                'path' => $karyawans->path(),
                'per_page' => $karyawans->perPage(),
                'to' => $karyawans->lastItem(),
                'total' => $karyawans->total(),
            ],
        ];

        return Inertia::render('karyawan/index', [
            'karyawans' => $structuredData,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('karyawan/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreKaryawanRequest $request)
    {
        $karyawan = $this->karyawanService->createKaryawan($request->validated());

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Karyawan berhasil ditambahkan',
                'data' => new KaryawanResource($karyawan),
            ], 201);
        }

        return redirect()->route('karyawan.index')->with('message', 'Karyawan berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): Response
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        return Inertia::render('karyawan/show', [
            'karyawan' => new KaryawanResource($karyawan),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        return Inertia::render('karyawan/edit', [
            'karyawan' => new KaryawanResource($karyawan),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateKaryawanRequest $request, int $id)
    {
        $karyawan = $this->karyawanService->updateKaryawan($id, $request->validated());

        if (!$karyawan) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Karyawan tidak ditemukan',
                ], 404);
            }

            return redirect()->route('karyawan.index')->withErrors(['message' => 'Karyawan tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Karyawan berhasil diperbarui',
                'data' => new KaryawanResource($karyawan),
            ]);
        }

        return redirect()->route('karyawan.index')->with('message', 'Karyawan berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $deleted = $this->karyawanService->deleteKaryawan($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Karyawan tidak ditemukan',
                ], 404);
            }

            return redirect()->route('karyawan.index')->withErrors(['message' => 'Karyawan tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Karyawan berhasil dihapus',
            ]);
        }

        return redirect()->route('karyawan.index')->with('message', 'Karyawan berhasil dihapus');
    }

    /**
     * Get karyawan by status
     */
    public function getByStatus(Request $request, string $status): Response
    {
        $perPage = $request->query('per_page', 10);
        $karyawans = $this->karyawanService->getKaryawanByStatus($status, $perPage);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($karyawans->getCollection() as $karyawan) {
            $resourceArray[] = (new KaryawanResource($karyawan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $karyawans->url(1),
                'last' => $karyawans->url($karyawans->lastPage()),
                'prev' => $karyawans->previousPageUrl(),
                'next' => $karyawans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $karyawans->currentPage(),
                'from' => $karyawans->firstItem(),
                'last_page' => $karyawans->lastPage(),
                'path' => $karyawans->path(),
                'per_page' => $karyawans->perPage(),
                'to' => $karyawans->lastItem(),
                'total' => $karyawans->total(),
            ],
        ];

        return Inertia::render('karyawan/index', [
            'karyawans' => $structuredData,
            'filters' => [
                'status' => $status,
            ],
        ]);
    }

    /**
     * Get karyawan by departemen
     */
    public function getByDepartemen(Request $request, int $departemenId): Response
    {
        $perPage = $request->query('per_page', 10);
        $karyawans = $this->karyawanService->getKaryawanByDepartemen($departemenId, $perPage);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($karyawans->getCollection() as $karyawan) {
            $resourceArray[] = (new KaryawanResource($karyawan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $karyawans->url(1),
                'last' => $karyawans->url($karyawans->lastPage()),
                'prev' => $karyawans->previousPageUrl(),
                'next' => $karyawans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $karyawans->currentPage(),
                'from' => $karyawans->firstItem(),
                'last_page' => $karyawans->lastPage(),
                'path' => $karyawans->path(),
                'per_page' => $karyawans->perPage(),
                'to' => $karyawans->lastItem(),
                'total' => $karyawans->total(),
            ],
        ];

        return Inertia::render('karyawan/index', [
            'karyawans' => $structuredData,
            'filters' => [
                'departemen_id' => $departemenId,
            ],
        ]);
    }

    /**
     * Search karyawan by various parameters
     */
    public function search(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $karyawans = $this->karyawanService->getAllKaryawan($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($karyawans->getCollection() as $karyawan) {
            $resourceArray[] = (new KaryawanResource($karyawan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $karyawans->url(1),
                'last' => $karyawans->url($karyawans->lastPage()),
                'prev' => $karyawans->previousPageUrl(),
                'next' => $karyawans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $karyawans->currentPage(),
                'from' => $karyawans->firstItem(),
                'last_page' => $karyawans->lastPage(),
                'path' => $karyawans->path(),
                'per_page' => $karyawans->perPage(),
                'to' => $karyawans->lastItem(),
                'total' => $karyawans->total(),
            ],
        ];

        return Inertia::render('karyawan/index', [
            'karyawans' => $structuredData,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Search karyawan specifically for department head selection
     */
    public function searchForSelection(Request $request)
    {
        $search = $request->query('q', '');

        $karyawans = $this->karyawanService->searchKaryawanForSelection($search);

        return response()->json($karyawans);
    }

    /**
     * Display kontrak list for a specific karyawan
     */
    public function kontraks(int $id): Response
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $kontraks = $karyawan->kontraks()->orderBy('tanggal_mulai', 'desc')->get();

        return Inertia::render('karyawan/kontraks', [
            'karyawan' => (new KaryawanResource($karyawan))->toArray(request()),
            'kontraks' => KontrakResource::collection($kontraks),
        ]);
    }

    /**
     * Display pendidikan list for a specific karyawan
     */
    public function pendidikans(int $id): Response
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $pendidikans = $karyawan->pendidikans()->orderBy('tahun_lulus', 'desc')->get();

        return Inertia::render('karyawan/pendidikan', [
            'karyawan' => (new KaryawanResource($karyawan))->toArray(request()),
            'pendidikans' => PendidikanResource::collection($pendidikans),
        ]);
    }

    /**
     * Display keluarga list for a specific karyawan
     */
    public function keluargas(int $id): Response
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $keluargas = $karyawan->keluargas()->get();

        return Inertia::render('karyawan/keluarga', [
            'karyawan' => (new KaryawanResource($karyawan))->toArray(request()),
            'keluargas' => KeluargaResource::collection($keluargas),
        ]);
    }

    /**
     * Store a new kontrak for a specific karyawan
     */
    public function storeKontrak(StoreKontrakRequest $request, int $id)
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $kontrakData = $request->validated();
        $kontrakData['karyawan_id'] = $id;

        // Handle file upload if present
        if ($request->hasFile('file_kontrak')) {
            $file = $request->file('file_kontrak');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('kontrak', $filename, 'public');
            $kontrakData['file_kontrak'] = $path;
        }

        $kontrak = Kontrak::create($kontrakData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Kontrak berhasil ditambahkan',
                'data' => new KontrakResource($kontrak),
            ], 201);
        }

        return redirect()->back()->with('message', 'Kontrak berhasil ditambahkan');
    }

    /**
     * Store a new pendidikan for a specific karyawan
     */
    public function storePendidikan(StorePendidikanRequest $request, int $id)
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $pendidikanData = $request->validated();
        $pendidikanData['karyawan_id'] = $id;

        // Handle file uploads if present
        if ($request->hasFile('file_ijazah')) {
            $file = $request->file('file_ijazah');
            $filename = time() . '_ijazah_' . $file->getClientOriginalName();
            $path = $file->storeAs('pendidikan', $filename, 'public');
            $pendidikanData['file_ijazah'] = $path;
        }

        if ($request->hasFile('file_transkrip')) {
            $file = $request->file('file_transkrip');
            $filename = time() . '_transkrip_' . $file->getClientOriginalName();
            $path = $file->storeAs('pendidikan', $filename, 'public');
            $pendidikanData['file_transkrip'] = $path;
        }

        $pendidikan = Pendidikan::create($pendidikanData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Pendidikan berhasil ditambahkan',
                'data' => new PendidikanResource($pendidikan),
            ], 201);
        }

        return redirect()->back()->with('message', 'Pendidikan berhasil ditambahkan');
    }

    /**
     * Store a new keluarga for a specific karyawan
     */
    public function storeKeluarga(StoreKeluargaRequest $request, int $id)
    {
        $karyawan = $this->karyawanService->getKaryawanById($id);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $keluargaData = $request->validated();
        $keluargaData['karyawan_id'] = $id;

        // Handle file upload if present
        if ($request->hasFile('file_ktp')) {
            $file = $request->file('file_ktp');
            $filename = time() . '_ktp_' . $file->getClientOriginalName();
            $path = $file->storeAs('keluarga', $filename, 'public');
            $keluargaData['file_ktp'] = $path;
        }

        $keluarga = Keluarga::create($keluargaData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Data keluarga berhasil ditambahkan',
                'data' => new KeluargaResource($keluarga),
            ], 201);
        }

        return redirect()->back()->with('message', 'Data keluarga berhasil ditambahkan');
    }

    /**
     * Update a specific kontrak for a karyawan
     */
    public function updateKontrak(UpdateKontrakRequest $request, int $karyawanId, int $kontrakId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $kontrak = Kontrak::find($kontrakId);

        if (!$kontrak) {
            abort(404, 'Kontrak tidak ditemukan');
        }

        $kontrakData = $request->validated();

        // Handle file upload if present
        if ($request->hasFile('file_kontrak')) {
            // Delete old file if exists
            if ($kontrak->file_kontrak) {
                \Storage::disk('public')->delete($kontrak->file_kontrak);
            }

            $file = $request->file('file_kontrak');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('kontrak', $filename, 'public');
            $kontrakData['file_kontrak'] = $path;
        }

        $kontrak->update($kontrakData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Kontrak berhasil diperbarui',
                'data' => new KontrakResource($kontrak),
            ]);
        }

        return redirect()->back()->with('message', 'Kontrak berhasil diperbarui');
    }

    /**
     * Update a specific pendidikan for a karyawan
     */
    public function updatePendidikan(UpdatePendidikanRequest $request, int $karyawanId, int $pendidikanId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $pendidikan = Pendidikan::find($pendidikanId);

        if (!$pendidikan) {
            abort(404, 'Pendidikan tidak ditemukan');
        }

        $pendidikanData = $request->validated();

        // Handle file uploads if present
        if ($request->hasFile('file_ijazah')) {
            // Delete old file if exists
            if ($pendidikan->file_ijazah) {
                \Storage::disk('public')->delete($pendidikan->file_ijazah);
            }

            $file = $request->file('file_ijazah');
            $filename = time() . '_ijazah_' . $file->getClientOriginalName();
            $path = $file->storeAs('pendidikan', $filename, 'public');
            $pendidikanData['file_ijazah'] = $path;
        }

        if ($request->hasFile('file_transkrip')) {
            // Delete old file if exists
            if ($pendidikan->file_transkrip) {
                \Storage::disk('public')->delete($pendidikan->file_transkrip);
            }

            $file = $request->file('file_transkrip');
            $filename = time() . '_transkrip_' . $file->getClientOriginalName();
            $path = $file->storeAs('pendidikan', $filename, 'public');
            $pendidikanData['file_transkrip'] = $path;
        }

        $pendidikan->update($pendidikanData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Pendidikan berhasil diperbarui',
                'data' => new PendidikanResource($pendidikan),
            ]);
        }

        return redirect()->back()->with('message', 'Pendidikan berhasil diperbarui');
    }

    /**
     * Update a specific keluarga for a karyawan
     */
    public function updateKeluarga(UpdateKeluargaRequest $request, int $karyawanId, int $keluargaId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $keluarga = Keluarga::find($keluargaId);

        if (!$keluarga) {
            abort(404, 'Data keluarga tidak ditemukan');
        }

        $keluargaData = $request->validated();

        // Handle file upload if present
        if ($request->hasFile('file_ktp')) {
            // Delete old file if exists
            if ($keluarga->file_ktp) {
                \Storage::disk('public')->delete($keluarga->file_ktp);
            }

            $file = $request->file('file_ktp');
            $filename = time() . '_ktp_' . $file->getClientOriginalName();
            $path = $file->storeAs('keluarga', $filename, 'public');
            $keluargaData['file_ktp'] = $path;
        }

        $keluarga->update($keluargaData);

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Data keluarga berhasil diperbarui',
                'data' => new KeluargaResource($keluarga),
            ]);
        }

        return redirect()->back()->with('message', 'Data keluarga berhasil diperbarui');
    }

    /**
     * Delete a specific kontrak for a karyawan
     */
    public function destroyKontrak(int $karyawanId, int $kontrakId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $kontrak = Kontrak::find($kontrakId);

        if (!$kontrak) {
            abort(404, 'Kontrak tidak ditemukan');
        }

        // Delete file if exists
        if ($kontrak->file_kontrak) {
            \Storage::disk('public')->delete($kontrak->file_kontrak);
        }

        $kontrak->delete();

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Kontrak berhasil dihapus',
            ]);
        }

        return redirect()->back()->with('message', 'Kontrak berhasil dihapus');
    }

    /**
     * Delete a specific pendidikan for a karyawan
     */
    public function destroyPendidikan(int $karyawanId, int $pendidikanId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $pendidikan = Pendidikan::find($pendidikanId);

        if (!$pendidikan) {
            abort(404, 'Pendidikan tidak ditemukan');
        }

        // Delete files if they exist
        if ($pendidikan->file_ijazah) {
            \Storage::disk('public')->delete($pendidikan->file_ijazah);
        }

        if ($pendidikan->file_transkrip) {
            \Storage::disk('public')->delete($pendidikan->file_transkrip);
        }

        $pendidikan->delete();

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Pendidikan berhasil dihapus',
            ]);
        }

        return redirect()->back()->with('message', 'Pendidikan berhasil dihapus');
    }

    /**
     * Delete a specific keluarga for a karyawan
     */
    public function destroyKeluarga(int $karyawanId, int $keluargaId)
    {
        $karyawan = $this->karyawanService->getKaryawanById($karyawanId);

        if (!$karyawan) {
            abort(404, 'Karyawan tidak ditemukan');
        }

        $keluarga = Keluarga::find($keluargaId);

        if (!$keluarga) {
            abort(404, 'Data keluarga tidak ditemukan');
        }

        // Delete file if exists
        if ($keluarga->file_ktp) {
            \Storage::disk('public')->delete($keluarga->file_ktp);
        }

        $keluarga->delete();

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Data keluarga berhasil dihapus',
            ]);
        }

        return redirect()->back()->with('message', 'Data keluarga berhasil dihapus');
    }
}
