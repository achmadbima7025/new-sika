import { Badge } from '@/components/ui/badge';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Edit, FileText, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
}

interface Kontrak {
  id: number;
  jenis_kontrak: string;
  nomor_kontrak: string;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  status: string;
  file_kontrak: string | null;
  keterangan: string | null;
  created_at: string;
}

interface KontraksProps {
  karyawan: Karyawan;
  kontraks: Kontrak[];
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
    title: 'Daftar Kontrak',
    href: '', // This will be dynamically set
  },
];

export default function Kontraks({ karyawan, kontraks }: KontraksProps) {
  breadcrumbs[2].href = `/karyawan/${karyawan.id}`;
  console.log(karyawan);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const {
    data,
    setData,
    delete: destroy,
    processing,
    errors,
    reset,
  } = useForm({
    jenis_kontrak: '',
    nomor_kontrak: '',
    tanggal_mulai: '',
    tanggal_selesai: '',
    status: 'Aktif',
    keterangan: '',
    file_kontrak: null as File | null,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setData({ ...data, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setData({ ...data, file_kontrak: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      // For file uploads, use fetch API directly since Inertia doesn't handle FormData with additional options well
      const updateFormData = new FormData();
      updateFormData.append('jenis_kontrak', data.jenis_kontrak);
      updateFormData.append('nomor_kontrak', data.nomor_kontrak);
      updateFormData.append('tanggal_mulai', data.tanggal_mulai);
      updateFormData.append('tanggal_selesai', data.tanggal_selesai || '');
      updateFormData.append('status', data.status);
      updateFormData.append('keterangan', data.keterangan || '');

      if (data.file_kontrak) {
        updateFormData.append('file_kontrak', data.file_kontrak);
      }

      // Use raw fetch for file uploads with PUT method
      fetch(`/karyawan/${karyawan.id}/kontraks/${editingId}`, {
        method: 'PUT',
        body: updateFormData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN':
            (
              document.querySelector(
                'meta[name="csrf-token"]',
              ) as HTMLMetaElement
            )?.content || '',
        },
      })
        .then((response) => {
          if (response.ok) {
            reset();
            setEditingId(null);
            setShowCreateForm(false);
            window.location.reload(); // Refresh to update the list
          } else {
            // Handle error
            console.error('Error updating kontrak');
          }
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    } else {
      // For new record with file uploads
      const createFormData = new FormData();
      createFormData.append('jenis_kontrak', data.jenis_kontrak);
      createFormData.append('nomor_kontrak', data.nomor_kontrak);
      createFormData.append('tanggal_mulai', data.tanggal_mulai);
      createFormData.append('tanggal_selesai', data.tanggal_selesai || '');
      createFormData.append('status', data.status);
      createFormData.append('keterangan', data.keterangan || '');

      if (data.file_kontrak) {
        createFormData.append('file_kontrak', data.file_kontrak);
      }

      // For file uploads, use fetch API directly
      fetch(`/karyawan/${karyawan.id}/kontraks`, {
        method: 'POST',
        body: createFormData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN':
            (
              document.querySelector(
                'meta[name="csrf-token"]',
              ) as HTMLMetaElement
            )?.content || '',
        },
      })
        .then((response) => {
          if (response.ok) {
            reset();
            setShowCreateForm(false);
            window.location.reload(); // Refresh to update the list
          } else {
            // Handle error
            console.error('Error creating kontrak');
          }
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  };

  const handleEdit = (kontrak: Kontrak) => {
    setData({
      jenis_kontrak: kontrak.jenis_kontrak,
      nomor_kontrak: kontrak.nomor_kontrak,
      tanggal_mulai: kontrak.tanggal_mulai,
      tanggal_selesai: kontrak.tanggal_selesai || '',
      status: kontrak.status,
      keterangan: kontrak.keterangan || '',
      file_kontrak: null,
    });
    setEditingId(kontrak.id);
    setShowCreateForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus kontrak ini?')) {
      destroy(`/karyawan/${karyawan.id}/kontraks/${id}`, {
        preserveScroll: true,
        onSuccess: () => {
          // The page will refresh automatically after successful deletion
        },
      });
    }
  };

  const handleCancel = () => {
    reset();
    setEditingId(null);
    setShowCreateForm(false);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Kontrak - ${karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Kontrak untuk {karyawan.nama} - {karyawan.nip}
          </h1>
          <p className="text-muted-foreground">
            Kelola data kontrak karyawan {karyawan.nama}
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informasi Karyawan</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  NIP
                </h3>
                <p className="text-lg font-semibold">{karyawan.nip}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">
                  Nama
                </h3>
                <p className="text-lg font-semibold">{karyawan.nama}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-4 flex justify-end">
          <Button
            onClick={() => {
              if (showCreateForm) {
                handleCancel();
              } else {
                setShowCreateForm(true);
                setEditingId(null);
                reset();
              }
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            {showCreateForm ? 'Batal' : 'Tambah Kontrak'}
          </Button>
        </div>

        {showCreateForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>
                {editingId ? 'Edit Kontrak' : 'Tambah Kontrak Baru'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="jenis_kontrak">Jenis Kontrak *</Label>
                    <Select
                      value={data.jenis_kontrak}
                      onValueChange={(value) =>
                        handleSelectChange('jenis_kontrak', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis kontrak" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PKWT">
                          PKWT (Perjanjian Kerja Waktu Tertentu)
                        </SelectItem>
                        <SelectItem value="PKWTT">
                          PKWTT (Perjanjian Kerja Waktu Tidak Tertentu)
                        </SelectItem>
                        <SelectItem value="Magang">Magang</SelectItem>
                        <SelectItem value="Kontrak Lepas">
                          Kontrak Lepas
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.jenis_kontrak && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.jenis_kontrak}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="nomor_kontrak">Nomor Kontrak *</Label>
                    <Input
                      id="nomor_kontrak"
                      name="nomor_kontrak"
                      value={data.nomor_kontrak}
                      onChange={handleInputChange}
                      required
                      placeholder="Nomor kontrak"
                    />
                    {errors.nomor_kontrak && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.nomor_kontrak}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tanggal_mulai">Tanggal Mulai *</Label>
                    <Input
                      id="tanggal_mulai"
                      name="tanggal_mulai"
                      type="date"
                      value={data.tanggal_mulai}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.tanggal_mulai && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.tanggal_mulai}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tanggal_selesai">Tanggal Selesai</Label>
                    <Input
                      id="tanggal_selesai"
                      name="tanggal_selesai"
                      type="date"
                      value={data.tanggal_selesai}
                      onChange={handleInputChange}
                    />
                    {errors.tanggal_selesai && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.tanggal_selesai}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="status">Status *</Label>
                    <Select
                      value={data.status}
                      onValueChange={(value) =>
                        handleSelectChange('status', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Aktif">Aktif</SelectItem>
                        <SelectItem value="Tidak Aktif">Tidak Aktif</SelectItem>
                        <SelectItem value="Selesai">Selesai</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.status && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.status}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="file_kontrak">File Kontrak</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="file_kontrak"
                        name="file_kontrak"
                        type="file"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                      />
                      {editingId &&
                        kontraks.find((k) => k.id === editingId)
                          ?.file_kontrak && (
                          <a
                            href={`/storage/${kontraks.find((k) => k.id === editingId)?.file_kontrak}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            <FileText className="h-5 w-5" />
                          </a>
                        )}
                    </div>
                    {errors.file_kontrak && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.file_kontrak}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="keterangan">Keterangan</Label>
                    <Textarea
                      id="keterangan"
                      name="keterangan"
                      value={data.keterangan}
                      onChange={handleInputChange}
                      placeholder="Keterangan tambahan tentang kontrak"
                      rows={3}
                    />
                    {errors.keterangan && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.keterangan}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                  >
                    Batal
                  </Button>
                  <Button type="submit" disabled={processing}>
                    {processing
                      ? editingId
                        ? 'Memperbarui...'
                        : 'Menyimpan...'
                      : editingId
                        ? 'Perbarui Kontrak'
                        : 'Simpan Kontrak'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Daftar Kontrak</CardTitle>
          </CardHeader>
          <CardContent>
            {kontraks.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Jenis Kontrak</TableHead>
                    <TableHead>Nomor Kontrak</TableHead>
                    <TableHead>Tanggal Mulai</TableHead>
                    <TableHead>Tanggal Selesai</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {kontraks.map((kontrak) => (
                    <TableRow key={kontrak.id}>
                      <TableCell className="font-medium">
                        {kontrak.jenis_kontrak}
                      </TableCell>
                      <TableCell>{kontrak.nomor_kontrak}</TableCell>
                      <TableCell>{formatDate(kontrak.tanggal_mulai)}</TableCell>
                      <TableCell>
                        {kontrak.tanggal_selesai
                          ? formatDate(kontrak.tanggal_selesai)
                          : '-'}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            kontrak.status === 'Aktif'
                              ? 'default'
                              : kontrak.status === 'Tidak Aktif'
                                ? 'secondary'
                                : 'destructive'
                          }
                        >
                          {kontrak.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {kontrak.file_kontrak && (
                            <a
                              href={`/storage/${kontrak.file_kontrak}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded p-1 text-blue-600 hover:bg-blue-100"
                              title="Lihat File"
                            >
                              <FileText className="h-4 w-4" />
                            </a>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(kontrak)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(kontrak.id)}
                            title="Hapus"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                Belum ada data kontrak untuk karyawan ini
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
