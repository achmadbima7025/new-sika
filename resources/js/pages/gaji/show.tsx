import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, DollarSign, FileText, Printer } from 'lucide-react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
    gaji_pokok: number;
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

interface GajiShowProps {
  gaji: Gaji;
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
  {
    title: 'Detail Gaji',
    href: '#',
  },
];

export default function GajiShow({ gaji }: GajiShowProps) {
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

  // Calculate total income
  const calculateTotalIncome = () => {
    return gaji.gaji_pokok + 
           gaji.tunjangan_jabatan + 
           gaji.tunjangan_transport + 
           gaji.tunjangan_makan + 
           gaji.tunjangan_lain + 
           gaji.lembur;
  };

  // Calculate total deductions
  const calculateTotalDeductions = () => {
    return gaji.pajak + 
           gaji.bpjs_kesehatan + 
           gaji.bpjs_ketenagakerjaan + 
           gaji.potongan_lain;
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Slip Gaji - ${gaji.karyawan.nama} (${formatPeriode(gaji.periode)})`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Detail Gaji Karyawan
              </h1>
              <p className="text-muted-foreground">
                Slip gaji {gaji.karyawan.nama} untuk periode {formatPeriode(gaji.periode)}
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak
              </Button>
              <Link href={`/gaji/${gaji.id}/edit`}>
                <Button variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <Link href="/gaji">
                <Button variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Kembali
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <CardTitle>Informasi Gaji</CardTitle>
              <div className="flex items-center gap-2">
                <Badge 
                  variant={
                    gaji.status_pembayaran === 'Dibayar' ? 'default' :
                    gaji.status_pembayaran === 'Pending' ? 'secondary' : 'destructive'
                  }
                >
                  {gaji.status_pembayaran}
                </Badge>
                {gaji.tanggal_pembayaran && (
                  <span className="text-sm text-muted-foreground">
                    Dibayar pada: {formatDate(gaji.tanggal_pembayaran)}
                  </span>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Employee Information */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Karyawan</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Nama</h4>
                    <p className="font-medium">{gaji.karyawan.nama}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">NIP</h4>
                    <p className="font-medium">{gaji.karyawan.nip}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Jabatan</h4>
                    <p className="font-medium">{gaji.karyawan.jabatan?.nama || '-'}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Departemen</h4>
                    <p className="font-medium">
                      {gaji.karyawan.departemen ? 
                        `${gaji.karyawan.departemen.nama} (${gaji.karyawan.departemen.kode})` : 
                        '-'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Periode</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Periode</h4>
                    <p className="font-medium">{formatPeriode(gaji.periode)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal Dibuat</h4>
                    <p className="font-medium">{formatDate(gaji.created_at)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal Diperbarui</h4>
                    <p className="font-medium">{formatDate(gaji.updated_at)}</p>
                  </div>
                  
                  {gaji.keterangan && (
                    <div className="col-span-2">
                      <h4 className="text-sm font-medium text-muted-foreground">Keterangan</h4>
                      <p className="font-medium">{gaji.keterangan}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Income Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Penghasilan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Gaji Pokok</span>
                  <span className="font-medium">{formatCurrency(gaji.gaji_pokok)}</span>
                </div>
                
                {gaji.tunjangan_jabatan > 0 && (
                  <div className="flex justify-between">
                    <span>Tunjangan Jabatan</span>
                    <span className="font-medium">{formatCurrency(gaji.tunjangan_jabatan)}</span>
                  </div>
                )}
                
                {gaji.tunjangan_transport > 0 && (
                  <div className="flex justify-between">
                    <span>Tunjangan Transport</span>
                    <span className="font-medium">{formatCurrency(gaji.tunjangan_transport)}</span>
                  </div>
                )}
                
                {gaji.tunjangan_makan > 0 && (
                  <div className="flex justify-between">
                    <span>Tunjangan Makan</span>
                    <span className="font-medium">{formatCurrency(gaji.tunjangan_makan)}</span>
                  </div>
                )}
                
                {gaji.tunjangan_lain > 0 && (
                  <div className="flex justify-between">
                    <span>Tunjangan Lain</span>
                    <span className="font-medium">{formatCurrency(gaji.tunjangan_lain)}</span>
                  </div>
                )}
                
                {gaji.lembur > 0 && (
                  <div className="flex justify-between">
                    <span>Lembur</span>
                    <span className="font-medium">{formatCurrency(gaji.lembur)}</span>
                  </div>
                )}
                
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total Penghasilan</span>
                    <span>{formatCurrency(calculateTotalIncome())}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Deductions Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 rotate-180" />
                Potongan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {gaji.pajak > 0 && (
                  <div className="flex justify-between">
                    <span>PPh 21 (Pajak)</span>
                    <span className="font-medium text-red-600">-{formatCurrency(gaji.pajak)}</span>
                  </div>
                )}
                
                {gaji.bpjs_kesehatan > 0 && (
                  <div className="flex justify-between">
                    <span>BPJS Kesehatan</span>
                    <span className="font-medium text-red-600">-{formatCurrency(gaji.bpjs_kesehatan)}</span>
                  </div>
                )}
                
                {gaji.bpjs_ketenagakerjaan > 0 && (
                  <div className="flex justify-between">
                    <span>BPJS Ketenagakerjaan</span>
                    <span className="font-medium text-red-600">-{formatCurrency(gaji.bpjs_ketenagakerjaan)}</span>
                  </div>
                )}
                
                {gaji.potongan_lain > 0 && (
                  <div className="flex justify-between">
                    <span>Potongan Lain</span>
                    <span className="font-medium text-red-600">-{formatCurrency(gaji.potongan_lain)}</span>
                  </div>
                )}
                
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total Potongan</span>
                    <span className="text-red-600">-{formatCurrency(calculateTotalDeductions())}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Net Salary Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Gaji Bersih
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-green-600">
              {formatCurrency(gaji.total_gaji)}
            </div>
            <p className="mt-2 text-muted-foreground">
              Terbilang: {terbilang(gaji.total_gaji)} Rupiah
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

// Helper function to convert number to words (simplified Indonesian version)
function terbilang(n: number): string {
  const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
  
  if (n < 12) return satuan[n];
  if (n < 20) return terbilang(n - 10) + ' Belas';
  if (n < 100) return terbilang(Math.floor(n / 10)) + ' Puluh ' + terbilang(n % 10);
  if (n < 200) return 'Seratus ' + terbilang(n - 100);
  if (n < 1000) return terbilang(Math.floor(n / 100)) + ' Ratus ' + terbilang(n % 100);
  if (n < 2000) return 'Seribu ' + terbilang(n - 1000);
  if (n < 1000000) return terbilang(Math.floor(n / 1000)) + ' Ribu ' + terbilang(n % 1000);
  if (n < 1000000000) return terbilang(Math.floor(n / 1000000)) + ' Juta ' + terbilang(n % 1000000);
  return terbilang(Math.floor(n / 1000000000)) + ' Miliar ' + terbilang(n % 1000000000);
}