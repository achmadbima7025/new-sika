import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';

import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

// Tipe data karyawan
interface Karyawan {
  id: number;
  user_id: number | null;
  nip: string;
  nik: string;
  nama: string;
  jenis_kelamin: string | null;
  tempat_lahir: string | null;
  tgl_lahir: string | null;
  agama: string | null;
  status_pernikahan: string | null;
  alamat: string | null;
  telp: string | null;
  email_pribadi: string | null;
  foto: string | null;
  status_karyawan: string;
  tanggal_masuk: string;
  tanggal_keluar: string | null;
  departemen_id: number;
  departemen: {
    id: number;
    nama: string;
    kode: string;
  };
  jabatan_id: number;
  jabatan: {
    id: number;
    nama: string;
    kode: string;
  };
  atasan_langsung_id: number | null;
  atasan_langsung: {
    id: number;
    nip: string;
    nama: string;
  } | null;
  user: {
    id: number;
    name: string;
    email: string;
  } | null;
  created_at: string;
  updated_at: string;
}

interface KaryawanEditProps {
  karyawan: { data: Karyawan };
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
  {
    title: 'Edit Karyawan',
    href: '#',
  },
];

export default function KaryawanEdit({
  karyawan: karyawan,
}: KaryawanEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    user_id: karyawan.data.user_id,
    nip: karyawan.data.nip,
    nik: karyawan.data.nik,
    nama: karyawan.data.nama,
    jenis_kelamin: karyawan.data.jenis_kelamin || '',
    tempat_lahir: karyawan.data.tempat_lahir || '',
    tgl_lahir: karyawan.data.tgl_lahir || '',
    agama: karyawan.data.agama || '',
    status_pernikahan: karyawan.data.status_pernikahan || '',
    alamat: karyawan.data.alamat || '',
    telp: karyawan.data.telp || '',
    email_pribadi: karyawan.data.email_pribadi || '',
    foto: karyawan.data.foto || '',
    status_karyawan: karyawan.data.status_karyawan,
    tanggal_masuk: karyawan.data.tanggal_masuk,
    tanggal_keluar: karyawan.data.tanggal_keluar || '',
    departemen_id: karyawan.data.departemen_id,
    jabatan_id: karyawan.data.jabatan_id,
    atasan_langsung_id: karyawan.data.atasan_langsung_id,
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
    put(`/karyawan/${karyawan.data.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Handle success
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Karyawan - ${karyawan.data.nama}`} />

        <div className="mb-4">
          <h1 className="text-2xl font-bold tracking-tight">Edit Karyawan</h1>
          <p className="text-muted-foreground">
            Perbarui data karyawan: {karyawan.data.nama}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Karyawan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="nip">NIP *</Label>
                    <Input
                      id="nip"
                      name="nip"
                      value={data.nip}
                      onChange={handleChange}
                      required
                      placeholder="Nomor Induk Pegawai"
                    />
                    {errors.nip && (
                      <p className="mt-1 text-sm text-red-500">{errors.nip}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="nik">NIK *</Label>
                    <Input
                      id="nik"
                      name="nik"
                      value={data.nik}
                      onChange={handleChange}
                      required
                      placeholder="Nomor Induk Kependudukan"
                    />
                    {errors.nik && (
                      <p className="mt-1 text-sm text-red-500">{errors.nik}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="nama">Nama Lengkap *</Label>
                    <Input
                      id="nama"
                      name="nama"
                      value={data.nama}
                      onChange={handleChange}
                      required
                      placeholder="Nama lengkap karyawan"
                    />
                    {errors.nama && (
                      <p className="mt-1 text-sm text-red-500">{errors.nama}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tempat_lahir">Tempat Lahir</Label>
                    <Input
                      id="tempat_lahir"
                      name="tempat_lahir"
                      value={data.tempat_lahir}
                      onChange={handleChange}
                      placeholder="Tempat lahir"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tgl_lahir">Tanggal Lahir</Label>
                    <Input
                      id="tgl_lahir"
                      name="tgl_lahir"
                      type="date"
                      value={data.tgl_lahir}
                      onChange={handleChange}
                      placeholder="Tanggal lahir"
                    />
                  </div>

                  <div>
                    <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                    <Select
                      value={data.jenis_kelamin}
                      onValueChange={(value) =>
                        handleSelectChange('jenis_kelamin', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="L">Laki-laki</SelectItem>
                        <SelectItem value="P">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="agama">Agama</Label>
                    <Select
                      value={data.agama}
                      onValueChange={(value) =>
                        handleSelectChange('agama', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih agama" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Islam">Islam</SelectItem>
                        <SelectItem value="Kristen">Kristen</SelectItem>
                        <SelectItem value="Katholik">Katholik</SelectItem>
                        <SelectItem value="Hindu">Hindu</SelectItem>
                        <SelectItem value="Buddha">Buddha</SelectItem>
                        <SelectItem value="Konghucu">Konghucu</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="status_pernikahan">Status Pernikahan</Label>
                    <Select
                      value={data.status_pernikahan}
                      onValueChange={(value) =>
                        handleSelectChange('status_pernikahan', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status pernikahan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Belum Kawin">Belum Kawin</SelectItem>
                        <SelectItem value="Kawin">Kawin</SelectItem>
                        <SelectItem value="Cerai Hidup">Cerai Hidup</SelectItem>
                        <SelectItem value="Cerai Mati">Cerai Mati</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="departemen_id">Departemen *</Label>
                    <Select
                      value={data.departemen_id.toString()}
                      onValueChange={(value) =>
                        handleSelectChange('departemen_id', parseInt(value))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih departemen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Teknologi Informasi</SelectItem>
                        <SelectItem value="2">Keuangan</SelectItem>
                        <SelectItem value="3">Human Resources</SelectItem>
                        <SelectItem value="4">Pemasaran</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.departemen_id && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.departemen_id}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="jabatan_id">Jabatan *</Label>
                    <Select
                      value={data.jabatan_id.toString()}
                      onValueChange={(value) =>
                        handleSelectChange('jabatan_id', parseInt(value))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jabatan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Manager</SelectItem>
                        <SelectItem value="2">Supervisor</SelectItem>
                        <SelectItem value="3">Staff</SelectItem>
                        <SelectItem value="4">Programmer</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.jabatan_id && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.jabatan_id}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="atasan_langsung_id">Atasan Langsung</Label>
                    <Select
                      value={data.atasan_langsung_id?.toString() || ''}
                      onValueChange={(value) =>
                        handleSelectChange(
                          'atasan_langsung_id',
                          parseInt(value),
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih atasan langsung" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Kepala Departemen</SelectItem>
                        <SelectItem value="2">Manager</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="status_karyawan">Status Karyawan *</Label>
                    <Select
                      value={data.status_karyawan}
                      onValueChange={(value) =>
                        handleSelectChange('status_karyawan', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status karyawan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Aktif">Aktif</SelectItem>
                        <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
                        <SelectItem value="Kontrak">Kontrak</SelectItem>
                        <SelectItem value="Magang">Magang</SelectItem>
                        <SelectItem value="Probation">Probation</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.status_karyawan && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.status_karyawan}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="alamat">Alamat</Label>
                  <Textarea
                    id="alamat"
                    name="alamat"
                    value={data.alamat}
                    onChange={handleChange}
                    placeholder="Alamat lengkap karyawan"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="telp">Telepon</Label>
                    <Input
                      id="telp"
                      name="telp"
                      type="tel"
                      value={data.telp}
                      onChange={handleChange}
                      placeholder="Nomor telepon"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email_pribadi">Email Pribadi</Label>
                    <Input
                      id="email_pribadi"
                      name="email_pribadi"
                      type="email"
                      value={data.email_pribadi}
                      onChange={handleChange}
                      placeholder="Email pribadi karyawan"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="tanggal_masuk">Tanggal Masuk *</Label>
                    <Input
                      id="tanggal_masuk"
                      name="tanggal_masuk"
                      type="date"
                      value={data.tanggal_masuk}
                      onChange={handleChange}
                      required
                    />
                    {errors.tanggal_masuk && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.tanggal_masuk}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tanggal_keluar">Tanggal Keluar</Label>
                    <Input
                      id="tanggal_keluar"
                      name="tanggal_keluar"
                      type="date"
                      value={data.tanggal_keluar}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="foto">Foto Profil</Label>
                  <Input
                    id="foto"
                    name="foto"
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        // Untuk saat ini, hanya menyimpan file name
                        setData('foto', file.name);
                      }
                    }}
                  />
                  <p className="mt-1 text-sm text-muted-foreground">
                    Upload foto profil karyawan (opsional)
                  </p>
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
                  {processing ? 'Memperbarui...' : 'Perbarui Karyawan'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
