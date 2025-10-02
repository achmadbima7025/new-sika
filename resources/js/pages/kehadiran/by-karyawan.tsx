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
import { Calendar, Clock, FileText, Search, User } from 'lucide-react';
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
  bulan?: string;
  tahun?: string;
}

interface KehadiranByKaryawanProps {
  kehadirans: KehadiranCollection;
  karyawan: Karyawan;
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
  {
    title: 'Kehadiran Karyawan',
    href: '#',
  },
];

export default function KehadiranByKaryawan({ kehadirans, karyawan, filters }: KehadiranByKaryawanProps) {
  const [bulan, setBulan] = useState(filters?.bulan || '');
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

  // Format time
  const formatTime = (timeString: string | null) => {
    if (!timeString) return '-';
    return timeString.substring(0, 5); // HH:MM format
  };

  // Handle filter
  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Build query parameters
    const params = new URLSearchParams();
    if (bulan) params.append('bulan', bulan);
    if (tahun) params.append('tahun', tahun);
    
    const queryString = params.toString();
    const url = `/kehadiran/karyawan/${karyawan.id}${queryString ? `?${queryString}` : ''}`;
    
    router.get(url, {}, {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => setIsLoading(false),
      onError: () => setIsLoading(false),
    });
  };

  // Reset filters
  const handleReset = () => {
    setBulan('');
    setTahun('');
    
    router.get(`/kehadiran/karyawan/${karyawan.id}`, {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Kehadiran - ${karyawan.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Kehadiran Karyawan
              </h1>
              <p className="text-muted-foreground">
                Riwayat kehadiran {karyawan.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Link href="/kehadiran">
                <Button variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Semua Kehadiran
                </Button>
              </Link>
              <Link href={`/karyawan/${karyawan.id}`}>
                <Button variant="outline">
                  <User className="mr-2 h-4 w-4" />
                  Profil Karyawan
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
            <CardTitle>Filter Kehadiran</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFilter} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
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
              <CardTitle>Riwayat Kehadiran</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {kehadirans.meta.from} - {kehadirans.meta.to} dari {kehadirans.meta.total} kehadiran
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Jam Masuk</TableHead>
                  <TableHead>Jam Keluar</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Keterangan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {kehadirans.data.length > 0 ? (
                  kehadirans.data.map((kehadiran) => (
                    <TableRow key={kehadiran.id}>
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
                        <div className="max-w-xs truncate">
                          {kehadiran.keterangan || '-'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Link href={`/kehadiran/${kehadiran.id}`}>
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </Link>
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