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
import { Calendar, FileText, Search, User, Plus } from 'lucide-react';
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
  status?: string;
  jenis?: string;
  tahun?: string;
}

interface CutiByKaryawanProps {
  cutis: CutiCollection;
  karyawan: Karyawan;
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
  {
    title: 'Cuti Karyawan',
    href: '#',
  },
];

export default function CutiByKaryawan({ cutis, karyawan, filters }: CutiByKaryawanProps) {
  const [status, setStatus] = useState(filters?.status || '');
  const [jenis, setJenis] = useState(filters?.jenis || '');
  const [tahun, setTahun] = useState(filters?.tahun || '');
  const [isLoading, setIsLoading] = useState(false);

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Handle filter
  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Build query parameters
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (jenis) params.append('jenis', jenis);
    if (tahun) params.append('tahun', tahun);
    
    const queryString = params.toString();
    const url = `/cuti/karyawan/${karyawan.id}${queryString ? `?${queryString}` : ''}`;
    
    router.get(url, {}, {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => setIsLoading(false),
      onError: () => setIsLoading(false),
    });
  };

  // Reset filters
  const handleReset = () => {
    setStatus('');
    setJenis('');
    setTahun('');
    
    router.get(`/cuti/karyawan/${karyawan.id}`, {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Cuti - ${karyawan.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Cuti Karyawan
              </h1>
              <p className="text-muted-foreground">
                Riwayat cuti {karyawan.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Link href="/cuti">
                <Button variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Semua Cuti
                </Button>
              </Link>
              <Link href={`/karyawan/${karyawan.id}`}>
                <Button variant="outline">
                  <User className="mr-2 h-4 w-4" />
                  Profil Karyawan
                </Button>
              </Link>
              <Link href={`/cuti/create?karyawan_id=${karyawan.id}`}>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajukan Cuti
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Informasi Karyawan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Nama</h3>
                <p className="text-lg font-semibold">{karyawan.nama}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">NIP</h3>
                <p className="text-lg font-semibold">{karyawan.nip}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Jabatan</h3>
                <p className="text-lg font-semibold">{karyawan.jabatan?.nama || '-'}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Departemen</h3>
                <p className="text-lg font-semibold">
                  {karyawan.departemen ? 
                    `${karyawan.departemen.nama} (${karyawan.departemen.kode})` : 
                    '-'
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter Cuti</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFilter} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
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
                  <Label htmlFor="tahun">Tahun</Label>
                  <Input
                    id="tahun"
                    placeholder="Masukkan tahun"
                    value={tahun}
                    onChange={(e) => setTahun(e.target.value)}
                    type="number"
                    min="2020"
                    max="2030"
                  />
                </div>

                <div className="flex items-end gap-2 pt-1">
                  <Button type="submit" disabled={isLoading}>
                    <Search className="mr-2 h-4 w-4" />
                    {isLoading ? 'Memfilter...' : 'Filter'}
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
              <CardTitle>Riwayat Cuti</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {cutis.meta.from} - {cutis.meta.to} dari {cutis.meta.total} pengajuan
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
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
                        <Link href={`/cuti/${cuti.id}`}>
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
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