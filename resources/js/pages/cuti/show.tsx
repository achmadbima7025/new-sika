import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, FileText, Printer, AlertCircle } from 'lucide-react';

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

interface CutiShowProps {
  cuti: Cuti;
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
    title: 'Detail Pengajuan Cuti',
    href: '#',
  },
];

export default function CutiShow({ cuti }: CutiShowProps) {
  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Format date and time
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Get status color variant
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Disetujui':
        return 'default';
      case 'Ditolak':
        return 'destructive';
      case 'Dibatalkan':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  // Get jenis cuti color variant
  const getJenisCutiVariant = (jenisCuti: string) => {
    switch (jenisCuti) {
      case 'Tahunan':
        return 'default';
      case 'Sakit':
        return 'destructive';
      case 'Hamil/Melahirkan':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Detail Pengajuan Cuti - ${cuti.karyawan.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Detail Pengajuan Cuti
              </h1>
              <p className="text-muted-foreground">
                Informasi lengkap pengajuan cuti {cuti.karyawan.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak
              </Button>
              <Link href={`/cuti/${cuti.id}/edit`}>
                <Button variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <Link href="/cuti">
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
              <CardTitle>Informasi Pengajuan Cuti</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={getStatusVariant(cuti.status)}>
                  {cuti.status}
                </Badge>
                <Badge variant={getJenisCutiVariant(cuti.jenis_cuti)}>
                  {cuti.jenis_cuti}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Karyawan Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Karyawan</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Nama</h4>
                    <p className="font-medium">{cuti.karyawan.nama}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">NIP</h4>
                    <p className="font-medium">{cuti.karyawan.nip}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Jabatan</h4>
                    <p className="font-medium">{cuti.karyawan.jabatan?.nama || '-'}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Departemen</h4>
                    <p className="font-medium">
                      {cuti.karyawan.departemen ? 
                        `${cuti.karyawan.departemen.nama} (${cuti.karyawan.departemen.kode})` : 
                        '-'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Cuti Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Cuti</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal Pengajuan</h4>
                    <p className="font-medium">{formatDate(cuti.tanggal_pengajuan)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal Mulai</h4>
                    <p className="font-medium">{formatDate(cuti.tanggal_mulai)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal Selesai</h4>
                    <p className="font-medium">{formatDate(cuti.tanggal_selesai)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Lama Cuti</h4>
                    <p className="font-medium">{cuti.lama_cuti} hari</p>
                  </div>
                  
                  {cuti.keterangan && (
                    <div className="col-span-2">
                      <h4 className="text-sm font-medium text-muted-foreground">Keterangan</h4>
                      <p className="font-medium">{cuti.keterangan}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Approval Information */}
            {(cuti.disetujui_oleh || cuti.catatan_penolakan) && (
              <Card className="border-dashed">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <AlertCircle className="h-5 w-5" />
                    Informasi Persetujuan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {cuti.disetujui_oleh && (
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground">Disetujui Oleh</h4>
                        <p className="font-medium">
                          {cuti.disetujui_oleh === cuti.karyawan.id 
                            ? `${cuti.karyawan.nama} (${cuti.karyawan.nip})` 
                            : 'Atasan'}
                        </p>
                      </div>
                    )}
                    
                    {cuti.catatan_penolakan && (
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground">
                          {cuti.status === 'Ditolak' ? 'Catatan Penolakan' : 'Catatan'}
                        </h4>
                        <p className="font-medium">{cuti.catatan_penolakan}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Riwayat Sistem</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Tanggal Dibuat</h4>
                <p className="font-medium">{formatDateTime(cuti.created_at)}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Tanggal Diperbarui</h4>
                <p className="font-medium">{formatDateTime(cuti.updated_at)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}