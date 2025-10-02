<?php

namespace App\Http\Controllers\Jabatan;

use App\Http\Controllers\Controller;
use App\Http\Resources\Jabatan\JabatanResource;
use App\Services\Jabatan\JabatanService;
use App\Http\Requests\Jabatan\StoreJabatanRequest;
use App\Http\Requests\Jabatan\UpdateJabatanRequest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class JabatanController extends Controller
{
    protected JabatanService $jabatanService;

    public function __construct(JabatanService $jabatanService)
    {
        $this->jabatanService = $jabatanService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $jabatans = $this->jabatanService->getAllJabatans($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($jabatans->getCollection() as $jabatan) {
            $resourceArray[] = (new JabatanResource($jabatan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $jabatans->url(1),
                'last' => $jabatans->url($jabatans->lastPage()),
                'prev' => $jabatans->previousPageUrl(),
                'next' => $jabatans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $jabatans->currentPage(),
                'from' => $jabatans->firstItem(),
                'last_page' => $jabatans->lastPage(),
                'path' => $jabatans->path(),
                'per_page' => $jabatans->perPage(),
                'to' => $jabatans->lastItem(),
                'total' => $jabatans->total(),
            ],
        ];

        return Inertia::render('jabatan/index', [
            'jabatans' => $structuredData,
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
        $departemens = $this->jabatanService->getAllDepartemensForSelection();

        return Inertia::render('jabatan/create', [
            'departemens' => $departemens,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreJabatanRequest $request)
    {
        $jabatan = $this->jabatanService->createJabatan($request->validated());

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Jabatan berhasil ditambahkan',
                'data' => new JabatanResource($jabatan),
            ], 201);
        }

        return redirect()->route('jabatan.index')->with('message', 'Jabatan berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): Response
    {
        $jabatan = $this->jabatanService->getJabatanById($id);

        if (!$jabatan) {
            abort(404, 'Jabatan tidak ditemukan');
        }

        return Inertia::render('jabatan/show', [
            'jabatan' => (new JabatanResource($jabatan))->toArray(request()),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $jabatan = $this->jabatanService->getJabatanById($id);

        if (!$jabatan) {
            abort(404, 'Jabatan tidak ditemukan');
        }

        // Get all departemens for the dropdown
        $departemens = $this->jabatanService->getAllDepartemensForSelection();

        return Inertia::render('jabatan/edit', [
            'jabatan' => (new JabatanResource($jabatan))->toArray(request()),
            'departemens' => $departemens,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateJabatanRequest $request, int $id)
    {
        $jabatan = $this->jabatanService->updateJabatan($id, $request->validated());

        if (!$jabatan) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Jabatan tidak ditemukan',
                ], 404);
            }

            return redirect()->route('jabatan.index')->withErrors(['message' => 'Jabatan tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Jabatan berhasil diperbarui',
                'data' => (new JabatanResource($jabatan))->toArray(request()),
            ]);
        }

        return redirect()->route('jabatan.index')->with('message', 'Jabatan berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $deleted = $this->jabatanService->deleteJabatan($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Jabatan tidak ditemukan',
                ], 404);
            }

            return redirect()->route('jabatan.index')->withErrors(['message' => 'Jabatan tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Jabatan berhasil dihapus',
            ]);
        }

        return redirect()->route('jabatan.index')->with('message', 'Jabatan berhasil dihapus');
    }

    /**
     * Search jabatans by various parameters
     */
    public function search(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $jabatans = $this->jabatanService->getAllJabatans($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($jabatans->getCollection() as $jabatan) {
            $resourceArray[] = (new JabatanResource($jabatan))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $jabatans->url(1),
                'last' => $jabatans->url($jabatans->lastPage()),
                'prev' => $jabatans->previousPageUrl(),
                'next' => $jabatans->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $jabatans->currentPage(),
                'from' => $jabatans->firstItem(),
                'last_page' => $jabatans->lastPage(),
                'path' => $jabatans->path(),
                'per_page' => $jabatans->perPage(),
                'to' => $jabatans->lastItem(),
                'total' => $jabatans->total(),
            ],
        ];

        return Inertia::render('jabatan/index', [
            'jabatans' => $structuredData,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }
}
