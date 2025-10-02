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
import { DollarSign, FileText, Plus, Search, Calendar } from 'lucide-react';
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

interface Gaji {
  id: number;
  karyawan_id: number;
  periode: string;
  gaji_pokok: number;
  tunjangan_jabatan: number;
  tunjangan_transport: number;
  tunjangan_makan: number;
  tunjangan_lain: number;
  lembur: number;
  pajak: number;
  bpjs_kesehatan: number;
  bpjs_ketenagakerjaan: number;
  potongan_lain: number;
  total_gaji: number;
  status_pembayaran: 'Pending' | 'Dibayar' | 'Gagal';
  tanggal_pembayaran: string | null;
  keterangan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface GajiCollection {
  data: Gaji[];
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
  bulan?: string;
  tahun?: string;
}

interface GajiIndexProps {
  gajis: GajiCollection;
  filters: Filters;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Gaji',
    href: '/gaji',
  },
];

export default function GajiIndex({ gajis, filters }: GajiIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  const [bulan, setBulan] = useState(filters?.bulan || '');
  const [tahun, setTahun] = useState(filters?.tahun || '');
  const [isLoading, setIsLoading] = useState(false);

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Format periode
  const formatPeriode = (periode: string) => {
    const [year, month] = periode.split('-');
    const monthNames = [
      '', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${monthNames[parseInt(month)]} ${year}`;
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Build query parameters
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (bulan) params.append('bulan', bulan);
    if (tahun) params.append('tahun', tahun);
    
    const queryString = params.toString();
    const url = `/gaji${queryString ? `?${queryString}` : ''}`;
    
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
    setBulan('');
    setTahun('');
    
    router.get('/gaji', {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  // Mark as paid
  const handleMarkAsPaid = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menandai gaji ini sebagai dibayar?')) {
      router.post(`/gaji/${id}/mark-as-paid`, {}, {
        preserveScroll: true,
        onSuccess: () => {
          // Reload the page to update status
          window.location.reload();
        },
      });
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Gaji" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Manajemen Gaji
            </h1>
            <p className="text-muted-foreground">
              Kelola data gaji karyawan
            </p>
          </div>

          <div className="flex gap-2">
            <Link href="/gaji/generate">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Generate Gaji
              </Button>
            </Link>
            <Link href="/gaji/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Tambah Gaji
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                <div>
                  <Label htmlFor="search">Cari</Label>
                  <Input
                    id="search"
                    placeholder="Cari berdasarkan nama, NIP, atau periode..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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
              <CardTitle>Daftar Gaji</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {gajis.meta.from} - {gajis.meta.to} dari {gajis.meta.total} gaji
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Karyawan</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Gaji Pokok</TableHead>
                  <TableHead>Total Gaji</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal Bayar</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {gajis.data.length > 0 ? (
                  gajis.data.map((gaji) => (
                    <TableRow key={gaji.id}>
                      <TableCell>
                        <div className="font-medium">{gaji.karyawan.nama}</div>
                        <div className="text-sm text-muted-foreground">
                          {gaji.karyawan.nip} - {gaji.karyawan.jabatan?.nama || '-'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatPeriode(gaji.periode)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-green-600">
                          {formatCurrency(gaji.gaji_pokok)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-lg text-blue-600">
                          {formatCurrency(gaji.total_gaji)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            gaji.status_pembayaran === 'Dibayar' ? 'default' :
                            gaji.status_pembayaran === 'Pending' ? 'secondary' : 'destructive'
                          }
                        >
                          {gaji.status_pembayaran}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {gaji.tanggal_pembayaran ? formatDate(gaji.tanggal_pembayaran) : '-'}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/gaji/${gaji.id}`}>
                            <Button size="sm" variant="outline">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </Link>
                          {gaji.status_pembayaran !== 'Dibayar' && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleMarkAsPaid(gaji.id)}
                            >
                              <DollarSign className="h-4 w-4" />
                            </Button>
                          )}
                          <Link href={`/gaji/${gaji.id}/edit`}>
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
                      Tidak ada data gaji ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {gajis.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {gajis.meta.current_page} dari {gajis.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {gajis.meta.links.map((link, index) => (
                    link.url && (
                      <Button
                        key={index}
                        variant={link.active ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          if (link.url) {
                            setIsLoading(true);
                            router.get(link.url, {}, {
                              preserveState: true,
                              preserveScroll: true,
                              onSuccess: () => setIsLoading(false),
                              onError: () => setIsLoading(false),
                            });
                          }
                        }}
                        disabled={!link.url}
                      >
                        {link.label.replace('«', '').replace('»', '').trim()}
                      </Button>
                    )
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}