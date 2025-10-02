import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';

import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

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
    title: 'Edit Jabatan',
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
  deskripsi: string;
  gaji_pokok: string;
  departemen_id: number;
  departemen: {
    id: number;
    nama: string;
    kode: string;
  };
}

interface JabatanEditProps {
  jabatan: Jabatan;
  departemens: Departemen[];
}

export default function JabatanEdit({ jabatan, departemens }: JabatanEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    nama: jabatan.nama,
    kode: jabatan.kode,
    deskripsi: jabatan.deskripsi || '',
    gaji_pokok: jabatan.gaji_pokok,
    departemen_id: jabatan.departemen_id,
  });

  // Update the breadcrumb with the jabatan name
  breadcrumbs[2].href = `/jabatan/${jabatan.id}/edit`;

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

  const handleNumberChange = (name: string, value: string) => {
    // Only allow numeric values with decimal points
    const numericValue = value.replace(/[^0-9.]/g, '');
    setData((prev) => ({
      ...prev,
      [name]: numericValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/jabatan/${jabatan.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Handle success
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Jabatan - ${jabatan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Edit Jabatan: {jabatan.nama}
          </h1>
          <p className="text-muted-foreground">
            Perbarui data jabatan dalam sistem
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Jabatan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="nama">Nama Jabatan *</Label>
                    <Input
                      id="nama"
                      name="nama"
                      value={data.nama}
                      onChange={handleChange}
                      required
                      placeholder="Nama jabatan"
                    />
                    {errors.nama && (
                      <p className="mt-1 text-sm text-red-500">{errors.nama}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="kode">Kode Jabatan *</Label>
                    <Input
                      id="kode"
                      name="kode"
                      value={data.kode}
                      onChange={handleChange}
                      required
                      placeholder="Kode unik jabatan"
                    />
                    {errors.kode && (
                      <p className="mt-1 text-sm text-red-500">{errors.kode}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="gaji_pokok">Gaji Pokok *</Label>
                    <Input
                      id="gaji_pokok"
                      name="gaji_pokok"
                      type="number"
                      step="0.01"
                      value={data.gaji_pokok}
                      onChange={(e) => handleNumberChange('gaji_pokok', e.target.value)}
                      required
                      placeholder="0.00"
                    />
                    {errors.gaji_pokok && (
                      <p className="mt-1 text-sm text-red-500">{errors.gaji_pokok}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="departemen_id">Departemen *</Label>
                    <select
                      id="departemen_id"
                      name="departemen_id"
                      value={data.departemen_id || ''}
                      onChange={(e) => handleSelectChange('departemen_id', Number(e.target.value))}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Pilih Departemen</option>
                      {departemens.map((departemen) => (
                        <option key={departemen.id} value={departemen.id}>
                          {departemen.nama} ({departemen.kode})
                        </option>
                      ))}
                    </select>
                    {errors.departemen_id && (
                      <p className="mt-1 text-sm text-red-500">{errors.departemen_id}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="deskripsi">Deskripsi</Label>
                    <Textarea
                      id="deskripsi"
                      name="deskripsi"
                      value={data.deskripsi}
                      onChange={handleChange}
                      placeholder="Deskripsi jabatan"
                      rows={3}
                    />
                    {errors.deskripsi && (
                      <p className="mt-1 text-sm text-red-500">{errors.deskripsi}</p>
                    )}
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
                  {processing ? 'Memperbarui...' : 'Perbarui Jabatan'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}