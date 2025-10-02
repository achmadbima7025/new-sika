import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import SearchableEmployeeSelect from '@/components/searchable-select/SearchableEmployeeSelect';

import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

interface Departemen {
  id: number;
  nama: string;
  kode: string;
  deskripsi: string;
  kepala_departemen_id: number | null;
}

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
}

interface DepartemenEditProps {
  departemen: Departemen;
  karyawans: Karyawan[];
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
    title: 'Edit Departemen',
    href: '#',
  },
];

export default function DepartemenEdit({
  departemen,
  karyawans,
}: DepartemenEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    nama: departemen.nama,
    kode: departemen.kode,
    deskripsi: departemen.deskripsi || '',
    kepala_departemen_id: departemen.kepala_departemen_id || undefined,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string | number | null) => {
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/departemen/${departemen.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Handle success
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Departemen - ${departemen.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Edit Departemen: {departemen.nama}
          </h1>
          <p className="text-muted-foreground">
            Perbarui data departemen di sistem
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Departemen</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="nama">Nama Departemen *</Label>
                    <Input
                      id="nama"
                      name="nama"
                      value={data.nama}
                      onChange={handleChange}
                      required
                      placeholder="Nama departemen"
                    />
                    {errors.nama && (
                      <p className="mt-1 text-sm text-red-500">{errors.nama}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="kode">Kode Departemen *</Label>
                    <Input
                      id="kode"
                      name="kode"
                      value={data.kode}
                      onChange={handleChange}
                      required
                      placeholder="Kode unik departemen"
                    />
                    {errors.kode && (
                      <p className="mt-1 text-sm text-red-500">{errors.kode}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <SearchableEmployeeSelect
                    label="Kepala Departemen"
                    value={data.kepala_departemen_id}
                    onChange={(value) => handleSelectChange('kepala_departemen_id', value)}
                    error={errors.kepala_departemen_id}
                    initialEmployees={karyawans}
                  />

                  <div>
                    <Label htmlFor="deskripsi">Deskripsi</Label>
                    <Textarea
                      id="deskripsi"
                      name="deskripsi"
                      value={data.deskripsi}
                      onChange={handleChange}
                      placeholder="Deskripsi departemen"
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => window.history.back()}
                >
                  Batal
                </Button>
                <Button type="submit" disabled={processing}>
                  {processing ? 'Menyimpan...' : 'Perbarui Departemen'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
