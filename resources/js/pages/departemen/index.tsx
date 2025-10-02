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

import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Building, Plus, Search } from 'lucide-react';
import { useState } from 'react';

interface Departemen {
  id: number;
  nama: string;
  kode: string;
  deskripsi: string;
  kepala_departemen: {
    id: number;
    nama: string;
    nip: string;
  } | null;
  jumlah_jabatan: number;
  jumlah_karyawan: number;
  created_at: string;
}

interface DepartemenCollection {
  data: Departemen[];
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

interface DepartemenIndexProps {
  departemens: DepartemenCollection;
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
    title: 'Manajemen Departemen',
    href: '/departemen',
  },
];

export default function DepartemenIndex({
  departemens,
  filters,
}: DepartemenIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  console.log(departemens.data[0]);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect ke halaman pencarian
    window.location.href = `/departemen?search=${search}`;
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Departemen" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Daftar Departemen
            </h1>
            <p className="text-muted-foreground">
              Kelola data departemen perusahaan
            </p>
          </div>

          <Link href="/departemen/create">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Departemen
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
                  placeholder="Cari berdasarkan nama, kode, atau deskripsi..."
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
              <CardTitle>Daftar Departemen</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {departemens.meta.from} - {departemens.meta.to} dari{' '}
                {departemens.meta.total} departemen
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Kepala Departemen</TableHead>
                  <TableHead>Jumlah Jabatan</TableHead>
                  <TableHead>Jumlah Karyawan</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departemens.data.length > 0 ? (
                  departemens.data.map((departemen, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">
                        {departemen.kode} - {departemen.id}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="rounded-full bg-muted p-2">
                            <Building className="h-4 w-4" />
                          </div>
                          {departemen.nama}
                        </div>
                      </TableCell>
                      <TableCell>
                        {departemen.kepala_departemen ? (
                          <div>
                            <div>{departemen.kepala_departemen.nama}</div>
                            <div className="text-xs text-muted-foreground">
                              {departemen.kepala_departemen.nip}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">
                          {departemen.jumlah_jabatan}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
                          {departemen.jumlah_karyawan}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/departemen/${departemen.id}`}>
                            <Button size="sm" variant="outline">
                              Lihat
                            </Button>
                          </Link>
                          <Link href={`/departemen/${departemen.id}/edit`}>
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
                      Tidak ada data departemen ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {departemens.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {departemens.meta.current_page} dari{' '}
                  {departemens.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {departemens.meta.links.map(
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
