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
import { Briefcase, Plus, Search } from 'lucide-react';
import { useState } from 'react';

interface Jabatan {
  id: number;
  nama: string;
  kode: string;
  deskripsi: string;
  gaji_pokok: string; // Will be formatted currency
  departemen: {
    id: number;
    nama: string;
    kode: string;
  };
  created_at: string;
}

interface JabatanCollection {
  data: Jabatan[];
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

interface JabatanIndexProps {
  jabatans: JabatanCollection;
  filters: {
    search?: string;
  };
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Jabatan',
    href: '/jabatan',
  },
];

export default function JabatanIndex({ jabatans, filters }: JabatanIndexProps) {
  const [search, setSearch] = useState(filters?.search || '');
  console.log(jabatans);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to search page
    window.location.href = `/jabatan?search=${search}`;
  };

  // Format currency
  const formatCurrency = (amount: string | number) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(num);
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Manajemen Jabatan" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Daftar Jabatan
            </h1>
            <p className="text-muted-foreground">
              Kelola data jabatan perusahaan
            </p>
          </div>

          <Link href="/jabatan/create">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Jabatan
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
              <CardTitle>Daftar Jabatan</CardTitle>
              <div className="text-sm text-muted-foreground">
                Menampilkan {jabatans.meta.from} - {jabatans.meta.to} dari{' '}
                {jabatans.meta.total} jabatan
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Departemen</TableHead>
                  <TableHead>Gaji Pokok</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jabatans.data.length > 0 ? (
                  jabatans.data.map((jabatan, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">
                        {jabatan.kode}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="rounded-full bg-muted p-2">
                            <Briefcase className="h-4 w-4" />
                          </div>
                          {jabatan.nama}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {jabatan.departemen.nama}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {jabatan.departemen.kode}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-green-600">
                          {formatCurrency(jabatan.gaji_pokok)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs truncate">
                          {jabatan.deskripsi || '-'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/jabatan/${jabatan.id}`}>
                            <Button size="sm" variant="outline">
                              Lihat
                            </Button>
                          </Link>
                          <Link href={`/jabatan/${jabatan.id}/edit`}>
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
                      Tidak ada data jabatan ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {jabatans.meta.last_page > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Halaman {jabatans.meta.current_page} dari{' '}
                  {jabatans.meta.last_page}
                </div>
                <div className="flex gap-2">
                  {/* Use links from meta if available, otherwise generate basic pagination */}
                  {jabatans.meta.links ? (
                    jabatans.meta.links.map(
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
                    )
                  ) : (
                    <>
                      <Button
                        variant={jabatans.meta.current_page === 1 ? 'outline' : 'default'}
                        size="sm"
                        onClick={() => jabatans.links.prev && (window.location.href = jabatans.links.prev)}
                        disabled={!jabatans.links.prev}
                      >
                        Previous
                      </Button>
                      <Button
                        variant={jabatans.meta.current_page === jabatans.meta.last_page ? 'outline' : 'default'}
                        size="sm"
                        onClick={() => jabatans.links.next && (window.location.href = jabatans.links.next)}
                        disabled={!jabatans.links.next}
                      >
                        Next
                      </Button>
                    </>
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
