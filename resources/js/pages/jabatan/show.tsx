import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Briefcase } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Jabatan',
    href: '/jabatan',
  },
  {
    title: 'Detail Jabatan',
    href: '', // This will be updated dynamically
  },
];

interface Departemen {
  id: number;
  nama: string;
  kode: string;
}

interface Jabatan {
  id: number;
  nama: string;
  kode: string;
  deskripsi: string | null;
  gaji_pokok: string;
  departemen_id: number;
  created_at: string;
  updated_at: string;
  departemen: Departemen;
}

interface JabatanShowProps {
  jabatan: Jabatan;
}

export default function JabatanShow({ jabatan }: JabatanShowProps) {
  console.log(jabatan);
  // Update the breadcrumb with the jabatan name
  breadcrumbs[2].href = `/jabatan/${jabatan.id}`;

  // Format currency
  const formatCurrency = (amount: string | number) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(num);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Detail Jabatan - ${jabatan.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Detail Jabatan: {jabatan.nama}
              </h1>
              <p className="text-muted-foreground">
                Informasi lengkap tentang jabatan {jabatan.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Link href={`/jabatan/${jabatan.id}/edit`}>
                <Button variant="outline">Edit</Button>
              </Link>
              <Link href="/jabatan">
                <Button variant="outline">Kembali</Button>
              </Link>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Informasi Jabatan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  Nama
                </h3>
                <p className="text-lg font-semibold">{jabatan.nama}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  Kode
                </h3>
                <p className="text-lg font-semibold">{jabatan.kode}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  Gaji Pokok
                </h3>
                <p className="text-lg font-semibold text-green-600">
                  {formatCurrency(jabatan.gaji_pokok)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  Departemen
                </h3>
                <p className="text-lg font-semibold">
                  {jabatan.departemen?.nama || 'Departemen tidak ditemukan'}
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({jabatan.departemen?.kode || '-'})
                  </span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground">
                Deskripsi
              </h3>
              <p className="text-base">{jabatan.deskripsi || '-'}</p>
            </div>

            <div className="pt-4">
              <h3 className="text-sm font-medium text-muted-foreground">
                Waktu Dibuat & Diperbarui
              </h3>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Dibuat</p>
                  <p className="text-base">{formatDate(jabatan.created_at)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Diperbarui</p>
                  <p className="text-base">{formatDate(jabatan.updated_at)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
