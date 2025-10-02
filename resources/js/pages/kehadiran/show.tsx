import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Clock, FileText, Printer } from 'lucide-react';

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

interface KehadiranShowProps {
  kehadiran: Kehadiran;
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
    title: 'Detail Kehadiran',
    href: '#',
  },
];

export default function KehadiranShow({ kehadiran }: KehadiranShowProps) {
  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Format datetime
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Format time
  const formatTime = (timeString: string | null) => {
    if (!timeString) return '-';
    return timeString.substring(0, 5); // HH:MM format
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Detail Kehadiran - ${kehadiran.karyawan.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Detail Kehadiran Karyawan
              </h1>
              <p className="text-muted-foreground">
                Informasi lengkap kehadiran {kehadiran.karyawan.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak
              </Button>
              <Link href={`/kehadiran/${kehadiran.id}/edit`}>
                <Button variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <Link href="/kehadiran">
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
              <CardTitle>Informasi Kehadiran</CardTitle>
              <div className="flex items-center gap-2">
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
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Karyawan</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Nama</h4>
                    <p className="font-medium">{kehadiran.karyawan.nama}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">NIP</h4>
                    <p className="font-medium">{kehadiran.karyawan.nip}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Jabatan</h4>
                    <p className="font-medium">{kehadiran.karyawan.jabatan?.nama || '-'}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Departemen</h4>
                    <p className="font-medium">
                      {kehadiran.karyawan.departemen ? 
                        `${kehadiran.karyawan.departemen.nama} (${kehadiran.karyawan.departemen.kode})` : 
                        '-'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informasi Kehadiran</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Tanggal</h4>
                    <p className="font-medium">{formatDate(kehadiran.tanggal)}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Jam Masuk</h4>
                    <p className="font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {formatTime(kehadiran.jam_masuk)}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Jam Keluar</h4>
                    <p className="font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {formatTime(kehadiran.jam_keluar)}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Durasi Kerja</h4>
                    <p className="font-medium">
                      {kehadiran.jam_masuk && kehadiran.jam_keluar ? '8 Jam' : '-'}
                    </p>
                  </div>
                  
                  {kehadiran.keterangan && (
                    <div className="col-span-2">
                      <h4 className="text-sm font-medium text-muted-foreground">Keterangan</h4>
                      <p className="font-medium">{kehadiran.keterangan}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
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
                <p className="font-medium">{formatDateTime(kehadiran.created_at)}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Tanggal Diperbarui</h4>
                <p className="font-medium">{formatDateTime(kehadiran.updated_at)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}