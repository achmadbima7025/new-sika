<?php

namespace App\Http\Controllers\Departemen;

use App\Http\Controllers\Controller;
use App\Http\Resources\Departemen\DepartemenResource;
use App\Services\Departemen\DepartemenService;
use App\Http\Requests\Departemen\StoreDepartemenRequest;
use App\Http\Requests\Departemen\UpdateDepartemenRequest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class DepartemenController extends Controller
{
    protected DepartemenService $departemenService;

    public function __construct(DepartemenService $departemenService)
    {
        $this->departemenService = $departemenService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $departemens = $this->departemenService->getAllDepartemens($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($departemens->getCollection() as $departemen) {
            $resourceArray[] = (new DepartemenResource($departemen))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $departemens->url(1),
                'last' => $departemens->url($departemens->lastPage()),
                'prev' => $departemens->previousPageUrl(),
                'next' => $departemens->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $departemens->currentPage(),
                'from' => $departemens->firstItem(),
                'last_page' => $departemens->lastPage(),
                'path' => $departemens->path(),
                'per_page' => $departemens->perPage(),
                'to' => $departemens->lastItem(),
                'total' => $departemens->total(),
            ],
        ];

        return Inertia::render('departemen/index', [
            'departemens' => $structuredData,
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
        $karyawans = $this->departemenService->getAllKaryawansForSelection();

        return Inertia::render('departemen/create', [
            'karyawans' => $karyawans,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreDepartemenRequest $request)
    {
        $departemen = $this->departemenService->createDepartemen($request->validated());

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Departemen berhasil ditambahkan',
                'data' => new DepartemenResource($departemen),
            ], 201);
        }

        return redirect()->route('departemen.index')->with('message', 'Departemen berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id): Response
    {
        $departemen = $this->departemenService->getDepartemenById($id);

        if (!$departemen) {
            abort(404, 'Departemen tidak ditemukan');
        }

        return Inertia::render('departemen/show', [
            'departemen' => (new DepartemenResource($departemen))->toArray(request()),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id): Response
    {
        $departemen = $this->departemenService->getDepartemenById($id);

        if (!$departemen) {
            abort(404, 'Departemen tidak ditemukan');
        }

        // Get all karyawans for the dropdown
        $karyawans = $this->departemenService->getAllKaryawansForSelection();

        return Inertia::render('departemen/edit', [
            'departemen' => (new DepartemenResource($departemen))->toArray(request()),
            'karyawans' => $karyawans,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateDepartemenRequest $request, int $id)
    {
        $departemen = $this->departemenService->updateDepartemen($id, $request->validated());

        if (!$departemen) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Departemen tidak ditemukan',
                ], 404);
            }

            return redirect()->route('departemen.index')->withErrors(['message' => 'Departemen tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Departemen berhasil diperbarui',
                'data' => new DepartemenResource($departemen),
            ]);
        }

        return redirect()->route('departemen.index')->with('message', 'Departemen berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $deleted = $this->departemenService->deleteDepartemen($id);

        if (!$deleted) {
            if (request()->wantsJson()) {
                return response()->json([
                    'message' => 'Departemen tidak ditemukan',
                ], 404);
            }

            return redirect()->route('departemen.index')->withErrors(['message' => 'Departemen tidak ditemukan']);
        }

        if (request()->wantsJson()) {
            return response()->json([
                'message' => 'Departemen berhasil dihapus',
            ]);
        }

        return redirect()->route('departemen.index')->with('message', 'Departemen berhasil dihapus');
    }

    /**
     * Search departemens by various parameters
     */
    public function search(Request $request): Response
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');

        $departemens = $this->departemenService->getAllDepartemens($perPage, $search);

        // Prepare the structured response without ResourceCollection
        $resourceArray = [];
        foreach ($departemens->getCollection() as $departemen) {
            $resourceArray[] = (new DepartemenResource($departemen))->toArray($request);
        }

        $structuredData = [
            'data' => $resourceArray,
            'links' => [
                'first' => $departemens->url(1),
                'last' => $departemens->url($departemens->lastPage()),
                'prev' => $departemens->previousPageUrl(),
                'next' => $departemens->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $departemens->currentPage(),
                'from' => $departemens->firstItem(),
                'last_page' => $departemens->lastPage(),
                'path' => $departemens->path(),
                'per_page' => $departemens->perPage(),
                'to' => $departemens->lastItem(),
                'total' => $departemens->total(),
            ],
        ];

        return Inertia::render('departemen/index', [
            'departemens' => $structuredData,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }
}
