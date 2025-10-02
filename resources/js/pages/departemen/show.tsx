import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Briefcase, Building, Users } from 'lucide-react';

interface Departemen {
  id: number;
  nama: string;
  kode: string;
  deskripsi: string | null;
  kepala_departemen: {
    id: number;
    nama: string;
    nip: string;
  } | null;
  jumlah_jabatan: number;
  jumlah_karyawan: number;
  created_at: string;
  updated_at: string;
}

interface DepartemenShowProps {
  departemen: Departemen;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Departemen',
    href: '/departemen',
  },
  {
    title: 'Detail Departemen',
    href: '#',
  },
];

export default function DepartemenShow({ departemen }: DepartemenShowProps) {
  console.log(departemen);
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Detail Departemen - ${departemen.nama}`} />

        <div className="py-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Detail Departemen: {departemen.nama}
              </h1>
              <p className="text-muted-foreground">
                Informasi lengkap tentang departemen {departemen.nama}
              </p>
            </div>

            <div className="flex gap-2">
              <Link href={`/departemen/${departemen.id}/edit`}>
                <Button variant="outline">Edit</Button>
              </Link>
              <Link href="/departemen">
                <Button variant="outline">Kembali</Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Departemen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Kode Departemen
                    </h3>
                    <p className="font-medium">{departemen.kode}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Nama Departemen
                    </h3>
                    <p className="font-medium">{departemen.nama}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Tanggal Dibuat
                    </h3>
                    <p className="font-medium">
                      {new Date(departemen.created_at).toLocaleDateString(
                        'id-ID',
                      )}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Terakhir Diubah
                    </h3>
                    <p className="font-medium">
                      {new Date(departemen.updated_at).toLocaleDateString(
                        'id-ID',
                      )}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">
                    Deskripsi
                  </h3>
                  <p className="mt-1">
                    {departemen.deskripsi || 'Tidak ada deskripsi'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Statistik</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-100 p-2">
                        <Briefcase className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Jumlah Jabatan
                        </p>
                        <p className="text-2xl font-bold">
                          {departemen.jumlah_jabatan}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-green-100 p-2">
                        <Users className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Jumlah Karyawan
                        </p>
                        <p className="text-2xl font-bold">
                          {departemen.jumlah_karyawan}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-purple-100 p-2">
                        <Building className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Kepala Departemen
                        </p>
                        <p className="text-lg font-bold">
                          {departemen.kepala_departemen
                            ? departemen.kepala_departemen.nama
                            : 'Belum ditentukan'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {departemen.kepala_departemen && (
              <Card>
                <CardHeader>
                  <CardTitle>Kepala Departemen</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-medium">
                      {departemen.kepala_departemen.nama}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {departemen.kepala_departemen.nip}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
