import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Plus, Search } from 'lucide-react';
import { useState } from 'react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
  };
  departemen?: {
    id: number;
    nama: string;
    kode: string;
  };
}

interface Cuti {
  id: number;
  karyawan_id: number;
  jenis_cuti: 'Tahunan' | 'Sakit' | 'Hamil/Melahirkan' | 'Besar' | 'Kecil' | 'Keagamaan' | 'Lainnya';
  tanggal_mulai: string;
  tanggal_selesai: string;
  lama_cuti: number;
  keterangan: string | null;
  status: 'Diajukan' | 'Disetujui' | 'Ditolak' | 'Dibatalkan';
  tanggal_pengajuan: string;
  disetujui_oleh: number | null;
  catatan_penolakan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface CutiCollection {
  data: Cuti[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

interface Filters {
  search?: string;
  status?: string;
  jenis?: string;
  tanggal_mulai?: string;
  tanggal_selesai?: string;
}

interface CutiIndexProps {
  cutis: CutiCollection;
  filters: Filters;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Cuti',
    href: '/cuti',
  },
];

export default function CutiIndex({ cutis, filters }: CutiIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  const [status, setStatus] = useState(filters?.status || '');
  const [jenis, setJenis] = useState(filters?.jenis || '');
  const [tanggalMulai, setTanggalMulai] = useState(filters?.tanggal_mulai || '');
  const [tanggalSelesai, setTanggalSelesai] = useState(filters?.tanggal_selesai || '');
  const [isLoading, setIsLoading] = useState(false);

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Build query parameters
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (status) params.append('status', status);
    if (jenis) params.append('jenis', jenis);
    if (tanggalMulai) params.append('tanggal_mulai', tanggalMulai);
    if (tanggalSelesai) params.append('tanggal_selesai', tanggalSelesai);
    
    const queryString = params.toString();
    const url = `/cuti${queryString ? `?${queryString}` : ''}`;
    
    router.get(url, {}, {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => setIsLoading(false),
      onError: () => setIsLoading(false),
    });
  };

  // Reset filters
  const handleReset = () => {
    setSearch('');
    setStatus('');
    setJenis('');
    setTanggalMulai('');
    setTanggalSelesai('');
    
    router.get('/cuti', {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Cuti" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Manajemen Cuti
            </h1>
            <p className="text-muted-foreground">
              Kelola pengajuan cuti karyawan
            </p>
          </div>

          <div className="flex gap-2">
            <Link href="/cuti/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Ajukan Cuti
              </Button>
            </Link>
          </div>
        </div>

        <Card className="my-4">
          <CardHeader>
            <CardTitle>Filter Pencarian</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
                <div>
                  <Label htmlFor="search">Cari</Label>
                  <Input
                    id="search"
                    placeholder="Cari berdasarkan nama, NIP, atau keterangan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Semua Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Semua Status</SelectItem>
                      <SelectItem value="Diajukan">Diajukan</SelectItem>
                      <SelectItem value="Disetujui">Disetujui</SelectItem>
                      <SelectItem value="Ditolak">Ditolak</SelectItem>
                      <SelectItem value="Dibatalkan">Dibatalkan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="jenis">Jenis Cuti</Label>
                  <Select value={jenis} onValueChange={setJenis}>
                    <SelectTrigger>
                      <SelectValue placeholder="Semua Jenis" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Semua Jenis</SelectItem>
                      <SelectItem value="Tahunan">Tahunan</SelectItem>
                      <SelectItem value="Sakit">Sakit</SelectItem>
                      <SelectItem value="Hamil/Melahirkan">Hamil/Melahirkan</SelectItem>
                      <SelectItem value="Besar">Besar</SelectItem>
                      <SelectItem value="Kecil">Kecil</SelectItem>
                      <SelectItem value="Keagamaan">Keagamaan</SelectItem>
                      <SelectItem value="Lainnya">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="tanggal_mulai">Tanggal Mulai</Label>
                  <Input
                    id="tanggal_mulai"
                    type="date"
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="tanggal_selesai">Tanggal Selesai</Label>
                  <Input
                    id="tanggal_selesai"
                    type="date"
                    value={tanggalSelesai}
                    onChange={(e) => setTanggalSelesai(e.target.value)}
                  />
                </div>

                <div className="flex items-end gap-2 pt-1">
                  <Button type="submit" disabled={isLoading}>
                    <Search className="mr-2 h-4 w-4" />
                    {isLoading ? 'Mencari...' : 'Cari'}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    Reset
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Daftar Pengajuan Cuti</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {cutis.meta.from} - {cutis.meta.to} dari {cutis.meta.total} pengajuan
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Karyawan</TableHead>
                  <TableHead>Jenis Cuti</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Lama</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal Pengajuan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cutis.data.length > 0 ? (
                  cutis.data.map((cuti) => (
                    <TableRow key={cuti.id}>
                      <TableCell>
                        <div className="font-medium">{cuti.karyawan.nama}</div>
                        <div className="text-sm text-muted-foreground">
                          {cuti.karyawan.nip} - {cuti.karyawan.jabatan?.nama || '-'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{cuti.jenis_cuti}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatDate(cuti.tanggal_mulai)}</div>
                        <div className="text-sm text-muted-foreground">
                          s/d {formatDate(cuti.tanggal_selesai)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{cuti.lama_cuti} hari</div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            cuti.status === 'Disetujui' ? 'default' :
                            cuti.status === 'Ditolak' ? 'destructive' :
                            cuti.status === 'Dibatalkan' ? 'outline' : 'secondary'
                          }
                        >
                          {cuti.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {formatDate(cuti.tanggal_pengajuan)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/cuti/${cuti.id}`}>
                            <Button size="sm" variant="outline">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={`/cuti/${cuti.id}/edit`}>
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                      Tidak ada pengajuan cuti ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {cutis.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {cutis.meta.current_page} dari {cutis.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {cutis.meta.links.map(
                    (link, index) =>
                      link.url && (
                        <Button
                          key={index}
                          variant={link.active ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            setIsLoading(true);
                            router.get(link.url!, {}, {
                              preserveScroll: true,
                              onSuccess: () => setIsLoading(false),
                              onError: () => setIsLoading(false),
                            });
                          }}
                          disabled={
                            !link.url ||
                            link.label.includes('Next') ||
                            link.label.includes('Previous')
                          }
                        >
                          {link.label.replace('«', '').replace('»', '').trim()}
                        </Button>
                      ),
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}