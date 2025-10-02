import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import karyawan from '@/routes/karyawan';

import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus, Search, User } from 'lucide-react';
import { useState } from 'react';

interface Karyawan {
  id: number;
  nip: string;
  nik: string;
  nama: string;
  email_pribadi: string;
  telp: string;
  status_karyawan: string;
  departemen: {
    id: number;
    nama: string;
    kode: string;
  };
  jabatan: {
    id: number;
    nama: string;
    kode: string;
  };
  created_at: string;
}

interface KaryawanCollection {
  data: Karyawan[];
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

interface KaryawanIndexProps {
  karyawans: KaryawanCollection;
  filters: {
    search?: string;
  };
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Karyawan',
    href: '/karyawan',
  },
];

export default function KaryawanIndex({
  karyawans,
  filters,
}: KaryawanIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  console.log(karyawans);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect ke halaman pencarian
    window.location.href = `/karyawan?search=${search}`;
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Karyawan" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Daftar Karyawan
            </h1>
            <p className="text-muted-foreground">
              Kelola data karyawan perusahaan
            </p>
          </div>

          <Link href={karyawan.create()}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Karyawan
            </Button>
          </Link>
        </div>

        <Card className="my-4">
          <CardHeader>
            <CardTitle>Filter Pencarian</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Cari berdasarkan nama, NIP, NIK, atau departemen..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full"
                />
              </div>
              <Button type="submit">
                <Search className="mr-2 h-4 w-4" />
                Cari
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Daftar Karyawan</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {karyawans.meta.from} - {karyawans.meta.to} dari{' '}
                {karyawans.meta.total} karyawan
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NIP</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Departemen</TableHead>
                  <TableHead>Jabatan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Kontak</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {karyawans.data.length > 0 ? (
                  karyawans.data.map((karyawanData) => (
                    <TableRow key={karyawanData.id}>
                      <TableCell className="font-medium">
                        {karyawanData.nip}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="rounded-full bg-muted p-2">
                            <User className="h-4 w-4" />
                          </div>
                          {karyawanData.nama}
                        </div>
                      </TableCell>
                      <TableCell>{karyawanData.departemen.nama}</TableCell>
                      <TableCell>{karyawanData.jabatan.nama}</TableCell>
                      <TableCell>
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${
                            karyawanData.status_karyawan === 'Aktif'
                              ? 'bg-green-100 text-green-800'
                              : karyawanData.status_karyawan === 'Tidak Aktif'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {karyawanData.status_karyawan}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{karyawanData.email_pribadi}</div>
                          <div>{karyawanData.telp}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/karyawan/${karyawanData.id}`}>
                            <Button size="sm" variant="outline">
                              Lihat
                            </Button>
                          </Link>
                          <Link href={`/karyawan/${karyawanData.id}/edit`}>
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
                      colSpan={7}
                      className="py-8 text-center text-muted-foreground"
                    >
                      Tidak ada data karyawan ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {karyawans.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {karyawans.meta.current_page} dari{' '}
                  {karyawans.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {karyawans.meta.links.map(
                    (link, index) =>
                      link.url && (
                        <Button
                          key={index}
                          variant={link.active ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => (window.location.href = link.url!)}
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
