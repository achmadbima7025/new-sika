import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Plus, FileText, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
}

interface Pendidikan {
  id: number;
  tingkat: string;
  nama_sekolah: string;
  jurusan: string | null;
  tahun_masuk: number;
  tahun_lulus: number | null;
  nilai: string | null;
  file_ijazah: string | null;
  file_transkrip: string | null;
  created_at: string;
}

interface PendidikanProps {
  karyawan: Karyawan;
  pendidikans: Pendidikan[];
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
    title: 'Riwayat Pendidikan',
    href: '', // This will be dynamically set
  },
];

export default function Pendidikan({ karyawan, pendidikans }: PendidikanProps) {
  breadcrumbs[2].href = `/karyawan/${karyawan.id}`;
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data, setData, delete: destroy, processing, errors, reset } = useForm({
    tingkat: '',
    nama_sekolah: '',
    jurusan: '',
    tahun_masuk: new Date().getFullYear().toString(),
    tahun_lulus: '',
    nilai: '',
    file_ijazah: null as File | null,
    file_transkrip: null as File | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setData({ ...data, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    if (e.target.files && e.target.files[0]) {
      setData({ ...data, [field]: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // For file uploads, we need to use a FormData approach
      const formData = new FormData();
      formData.append('tingkat', data.tingkat);
      formData.append('nama_sekolah', data.nama_sekolah);
      formData.append('jurusan', data.jurusan);
      formData.append('tahun_masuk', data.tahun_masuk);
      formData.append('tahun_lulus', data.tahun_lulus || '');
      formData.append('nilai', data.nilai || '');
      
      if (data.file_ijazah) {
        formData.append('file_ijazah', data.file_ijazah);
      }
      
      if (data.file_transkrip) {
        formData.append('file_transkrip', data.file_transkrip);
      }
      
      // Use raw fetch for file uploads with PUT method
      const updateFormData = new FormData();
      updateFormData.append('tingkat', data.tingkat);
      updateFormData.append('nama_sekolah', data.nama_sekolah);
      updateFormData.append('jurusan', data.jurusan);
      updateFormData.append('tahun_masuk', data.tahun_masuk);
      updateFormData.append('tahun_lulus', data.tahun_lulus || '');
      updateFormData.append('nilai', data.nilai || '');
      
      if (data.file_ijazah) {
        updateFormData.append('file_ijazah', data.file_ijazah);
      }
      
      if (data.file_transkrip) {
        updateFormData.append('file_transkrip', data.file_transkrip);
      }
      
      fetch(`/karyawan/${karyawan.id}/pendidikans/${editingId}`, {
        method: 'PUT',
        body: updateFormData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
        },
      })
      .then(response => {
        if (response.ok) {
          reset();
          setEditingId(null);
          setShowCreateForm(false);
          window.location.reload(); // Refresh to update the list
        } else {
          // Handle error
          console.error('Error updating pendidikan');
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
    } else {
      // For file uploads, we need to use a FormData approach
      const formData = new FormData();
      formData.append('tingkat', data.tingkat);
      formData.append('nama_sekolah', data.nama_sekolah);
      formData.append('jurusan', data.jurusan);
      formData.append('tahun_masuk', data.tahun_masuk);
      formData.append('tahun_lulus', data.tahun_lulus || '');
      formData.append('nilai', data.nilai || '');
      
      if (data.file_ijazah) {
        formData.append('file_ijazah', data.file_ijazah);
      }
      
      if (data.file_transkrip) {
        formData.append('file_transkrip', data.file_transkrip);
      }
      
      // For new record with file uploads
      const createFormData = new FormData();
      createFormData.append('tingkat', data.tingkat);
      createFormData.append('nama_sekolah', data.nama_sekolah);
      createFormData.append('jurusan', data.jurusan);
      createFormData.append('tahun_masuk', data.tahun_masuk);
      createFormData.append('tahun_lulus', data.tahun_lulus || '');
      createFormData.append('nilai', data.nilai || '');
      
      if (data.file_ijazah) {
        createFormData.append('file_ijazah', data.file_ijazah);
      }
      
      if (data.file_transkrip) {
        createFormData.append('file_transkrip', data.file_transkrip);
      }
      
      // For file uploads, use fetch API directly
      fetch(`/karyawan/${karyawan.id}/pendidikans`, {
        method: 'POST',
        body: createFormData,
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
        },
      })
      .then(response => {
        if (response.ok) {
          reset();
          setShowCreateForm(false);
          window.location.reload(); // Refresh to update the list
        } else {
          // Handle error
          console.error('Error creating pendidikan');
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
    }
  };

  const handleEdit = (pendidikan: Pendidikan) => {
    setData({
      tingkat: pendidikan.tingkat,
      nama_sekolah: pendidikan.nama_sekolah,
      jurusan: pendidikan.jurusan || '',
      tahun_masuk: pendidikan.tahun_masuk.toString(),
      tahun_lulus: pendidikan.tahun_lulus ? pendidikan.tahun_lulus.toString() : '',
      nilai: pendidikan.nilai || '',
      file_ijazah: null,
      file_transkrip: null,
    });
    setEditingId(pendidikan.id);
    setShowCreateForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus data pendidikan ini?')) {
      destroy(`/karyawan/${karyawan.id}/pendidikans/${id}`, {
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

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Riwayat Pendidikan - ${karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Riwayat Pendidikan - {karyawan.nama} - {karyawan.nip}
          </h1>
          <p className="text-muted-foreground">
            Kelola riwayat pendidikan karyawan {karyawan.nama}
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Informasi Karyawan</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">NIP</h3>
                <p className="text-lg font-semibold">{karyawan.nip}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Nama</h3>
                <p className="text-lg font-semibold">{karyawan.nama}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end mb-4">
          <Button onClick={() => {
            if (showCreateForm) {
              handleCancel();
            } else {
              setShowCreateForm(true);
              setEditingId(null);
              reset();
            }
          }}>
            <Plus className="mr-2 h-4 w-4" />
            {showCreateForm ? 'Batal' : 'Tambah Pendidikan'}
          </Button>
        </div>

        {showCreateForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>{editingId ? 'Edit Pendidikan' : 'Tambah Riwayat Pendidikan'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tingkat">Tingkat Pendidikan *</Label>
                    <Select value={data.tingkat} onValueChange={(value) => handleSelectChange('tingkat', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih tingkat pendidikan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SD">SD</SelectItem>
                        <SelectItem value="SMP">SMP</SelectItem>
                        <SelectItem value="SMA">SMA</SelectItem>
                        <SelectItem value="D3">D3</SelectItem>
                        <SelectItem value="S1">S1</SelectItem>
                        <SelectItem value="S2">S2</SelectItem>
                        <SelectItem value="S3">S3</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.tingkat && (
                      <p className="mt-1 text-sm text-red-500">{errors.tingkat}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="nama_sekolah">Nama Sekolah/Universitas *</Label>
                    <Input
                      id="nama_sekolah"
                      name="nama_sekolah"
                      value={data.nama_sekolah}
                      onChange={handleInputChange}
                      required
                      placeholder="Nama sekolah atau universitas"
                    />
                    {errors.nama_sekolah && (
                      <p className="mt-1 text-sm text-red-500">{errors.nama_sekolah}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="jurusan">Jurusan</Label>
                    <Input
                      id="jurusan"
                      name="jurusan"
                      value={data.jurusan}
                      onChange={handleInputChange}
                      placeholder="Jurusan atau program studi"
                    />
                    {errors.jurusan && (
                      <p className="mt-1 text-sm text-red-500">{errors.jurusan}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tahun_masuk">Tahun Masuk *</Label>
                      <Input
                        id="tahun_masuk"
                        name="tahun_masuk"
                        type="number"
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        value={data.tahun_masuk}
                        onChange={handleInputChange}
                        required
                      />
                      {errors.tahun_masuk && (
                        <p className="mt-1 text-sm text-red-500">{errors.tahun_masuk}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="tahun_lulus">Tahun Lulus</Label>
                      <Input
                        id="tahun_lulus"
                        name="tahun_lulus"
                        type="number"
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        value={data.tahun_lulus}
                        onChange={handleInputChange}
                      />
                      {errors.tahun_lulus && (
                        <p className="mt-1 text-sm text-red-500">{errors.tahun_lulus}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="nilai">Nilai/IPK</Label>
                    <Input
                      id="nilai"
                      name="nilai"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      value={data.nilai}
                      onChange={handleInputChange}
                      placeholder="Contoh: 3.75"
                    />
                    {errors.nilai && (
                      <p className="mt-1 text-sm text-red-500">{errors.nilai}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="file_ijazah">File Ijazah</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="file_ijazah"
                        name="file_ijazah"
                        type="file"
                        onChange={(e) => handleFileChange(e, 'file_ijazah')}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {editingId && pendidikans.find(p => p.id === editingId)?.file_ijazah && (
                        <a 
                          href={`/storage/${pendidikans.find(p => p.id === editingId)?.file_ijazah}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          <FileText className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    {errors.file_ijazah && (
                      <p className="mt-1 text-sm text-red-500">{errors.file_ijazah}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="file_transkrip">File Transkrip</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="file_transkrip"
                        name="file_transkrip"
                        type="file"
                        onChange={(e) => handleFileChange(e, 'file_transkrip')}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {editingId && pendidikans.find(p => p.id === editingId)?.file_transkrip && (
                        <a 
                          href={`/storage/${pendidikans.find(p => p.id === editingId)?.file_transkrip}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          <FileText className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    {errors.file_transkrip && (
                      <p className="mt-1 text-sm text-red-500">{errors.file_transkrip}</p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    Batal
                  </Button>
                  <Button type="submit" disabled={processing}>
                    {processing ? (editingId ? 'Memperbarui...' : 'Menyimpan...') : (editingId ? 'Perbarui Pendidikan' : 'Simpan Pendidikan')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Riwayat Pendidikan</CardTitle>
          </CardHeader>
          <CardContent>
            {pendidikans.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tingkat</TableHead>
                    <TableHead>Nama Sekolah/Universitas</TableHead>
                    <TableHead>Jurusan</TableHead>
                    <TableHead>Masuk - Lulus</TableHead>
                    <TableHead>Nilai/IPK</TableHead>
                    <TableHead>File</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendidikans
                    .sort((a, b) => (b.tahun_lulus || 0) - (a.tahun_lulus || 0) || b.tahun_masuk - a.tahun_masuk)
                    .map((pendidikan) => (
                      <TableRow key={pendidikan.id}>
                        <TableCell className="font-medium">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                            {pendidikan.tingkat}
                          </span>
                        </TableCell>
                        <TableCell>{pendidikan.nama_sekolah}</TableCell>
                        <TableCell>{pendidikan.jurusan || '-'}</TableCell>
                        <TableCell>
                          {pendidikan.tahun_masuk} - {pendidikan.tahun_lulus || 'Sedang Berlangsung'}
                        </TableCell>
                        <TableCell>{pendidikan.nilai || '-'}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {pendidikan.file_ijazah && (
                              <a 
                                href={`/storage/${pendidikan.file_ijazah}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline flex items-center"
                                title="Lihat Ijazah"
                              >
                                <FileText className="h-4 w-4 mr-1" /> Ijazah
                              </a>
                            )}
                            {pendidikan.file_transkrip && (
                              <a 
                                href={`/storage/${pendidikan.file_transkrip}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline flex items-center"
                                title="Lihat Transkrip"
                              >
                                <FileText className="h-4 w-4 mr-1" /> Transkrip
                              </a>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleEdit(pendidikan)}
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleDelete(pendidikan.id)}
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
                Belum ada riwayat pendidikan untuk karyawan ini
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}