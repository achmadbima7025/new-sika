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
import { Calendar, Clock, FileText, Plus, Search } from 'lucide-react';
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

interface Kehadiran {
  id: number;
  karyawan_id: number;
  tanggal: string;
  jam_masuk: string | null;
  jam_keluar: string | null;
  status_kehadiran: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa' | 'Cuti';
  keterangan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface KehadiranCollection {
  data: Kehadiran[];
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
  tanggal?: string;
  bulan?: string;
  tahun?: string;
  status?: string;
}

interface KehadiranIndexProps {
  kehadirans: KehadiranCollection;
  filters: Filters;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Kehadiran',
    href: '/kehadiran',
  },
];

export default function KehadiranIndex({ kehadirans, filters }: KehadiranIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  const [tanggal, setTanggal] = useState(filters?.tanggal || '');
  const [bulan, setBulan] = useState(filters?.bulan || '');
  const [tahun, setTahun] = useState(filters?.tahun || '');
  const [status, setStatus] = useState(filters?.status || '');
  const [isLoading, setIsLoading] = useState(false);

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Format time
  const formatTime = (timeString: string | null) => {
    if (!timeString) return '-';
    return timeString.substring(0, 5); // HH:MM format
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Build query parameters
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (tanggal) params.append('tanggal', tanggal);
    if (bulan) params.append('bulan', bulan);
    if (tahun) params.append('tahun', tahun);
    if (status) params.append('status', status);
    
    const queryString = params.toString();
    const url = `/kehadiran${queryString ? `?${queryString}` : ''}`;
    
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
    setTanggal('');
    setBulan('');
    setTahun('');
    setStatus('');
    
    router.get('/kehadiran', {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Kehadiran" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Manajemen Kehadiran
            </h1>
            <p className="text-muted-foreground">
              Kelola data kehadiran karyawan
            </p>
          </div>

          <div className="flex gap-2">
            <Link href="/kehadiran/generate">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Generate Kehadiran
              </Button>
            </Link>
            <Link href="/kehadiran/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Tambah Kehadiran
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
                    placeholder="Cari berdasarkan nama, NIP..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="tanggal">Tanggal</Label>
                  <Input
                    id="tanggal"
                    type="date"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="bulan">Bulan</Label>
                  <Select value={bulan} onValueChange={setBulan}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih bulan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="01">Januari</SelectItem>
                      <SelectItem value="02">Februari</SelectItem>
                      <SelectItem value="03">Maret</SelectItem>
                      <SelectItem value="04">April</SelectItem>
                      <SelectItem value="05">Mei</SelectItem>
                      <SelectItem value="06">Juni</SelectItem>
                      <SelectItem value="07">Juli</SelectItem>
                      <SelectItem value="08">Agustus</SelectItem>
                      <SelectItem value="09">September</SelectItem>
                      <SelectItem value="10">Oktober</SelectItem>
                      <SelectItem value="11">November</SelectItem>
                      <SelectItem value="12">Desember</SelectItem>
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

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Semua Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Semua Status</SelectItem>
                      <SelectItem value="Hadir">Hadir</SelectItem>
                      <SelectItem value="Izin">Izin</SelectItem>
                      <SelectItem value="Sakit">Sakit</SelectItem>
                      <SelectItem value="Alpa">Alpa</SelectItem>
                      <SelectItem value="Cuti">Cuti</SelectItem>
                    </SelectContent>
                  </Select>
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
              <CardTitle>Daftar Kehadiran</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {kehadirans.meta.from} - {kehadirans.meta.to} dari {kehadirans.meta.total} kehadiran
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Karyawan</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Jam Masuk</TableHead>
                  <TableHead>Jam Keluar</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {kehadirans.data.length > 0 ? (
                  kehadirans.data.map((kehadiran) => (
                    <TableRow key={kehadiran.id}>
                      <TableCell>
                        <div className="font-medium">{kehadiran.karyawan.nama}</div>
                        <div className="text-sm text-muted-foreground">
                          {kehadiran.karyawan.nip} - {kehadiran.karyawan.jabatan?.nama || '-'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatDate(kehadiran.tanggal)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {formatTime(kehadiran.jam_masuk)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {formatTime(kehadiran.jam_keluar)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            kehadiran.status_kehadiran === 'Hadir' ? 'default' :
                            kehadiran.status_kehadiran === 'Izin' ? 'secondary' :
                            kehadiran.status_kehadiran === 'Sakit' ? 'destructive' :
                            kehadiran.status_kehadiran === 'Alpa' ? 'outline' : 'default'
                          }
                        >
                          {kehadiran.status_kehadiran}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/kehadiran/${kehadiran.id}`}>
                            <Button size="sm" variant="outline">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={`/kehadiran/${kehadiran.id}/edit`}>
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
                    <TableCell
                      colSpan={6}
                      className="py-8 text-center text-muted-foreground"
                    >
                      Tidak ada data kehadiran ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {kehadirans.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {kehadirans.meta.current_page} dari {kehadirans.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {kehadirans.meta.links.map(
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