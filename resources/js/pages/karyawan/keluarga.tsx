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

interface Keluarga {
  id: number;
  nama: string;
  hubungan: string;
  tgl_lahir: string;
  pekerjaan: string | null;
  status_tanggungan: boolean;
  file_ktp: string | null;
  created_at: string;
}

interface KeluargaProps {
  karyawan: Karyawan;
  keluargas: Keluarga[];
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
    title: 'Data Keluarga',
    href: '', // This will be dynamically set
  },
];

export default function Keluarga({ karyawan, keluargas }: KeluargaProps) {
  breadcrumbs[2].href = `/karyawan/${karyawan.id}`;
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data, setData, delete: destroy, processing, errors, reset } = useForm({
    nama: '',
    hubungan: '',
    tgl_lahir: '',
    pekerjaan: '',
    status_tanggungan: false,
    file_ktp: null as File | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setData({ ...data, [name]: value });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, status_tanggungan: e.target.checked });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setData({ ...data, file_ktp: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // For file uploads, we need to use a FormData approach
      const formData = new FormData();
      formData.append('nama', data.nama);
      formData.append('hubungan', data.hubungan);
      formData.append('tgl_lahir', data.tgl_lahir);
      formData.append('pekerjaan', data.pekerjaan || '');
      formData.append('status_tanggungan', data.status_tanggungan ? '1' : '0');
      
      if (data.file_ktp) {
        formData.append('file_ktp', data.file_ktp);
      }
      
      // Use raw fetch for file uploads with PUT method
      const updateFormData = new FormData();
      updateFormData.append('nama', data.nama);
      updateFormData.append('hubungan', data.hubungan);
      updateFormData.append('tgl_lahir', data.tgl_lahir);
      updateFormData.append('pekerjaan', data.pekerjaan || '');
      updateFormData.append('status_tanggungan', data.status_tanggungan ? '1' : '0');
      
      if (data.file_ktp) {
        updateFormData.append('file_ktp', data.file_ktp);
      }
      
      fetch(`/karyawan/${karyawan.id}/keluargas/${editingId}`, {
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
          console.error('Error updating keluarga');
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
    } else {
      // For file uploads, we need to use a FormData approach
      const formData = new FormData();
      formData.append('nama', data.nama);
      formData.append('hubungan', data.hubungan);
      formData.append('tgl_lahir', data.tgl_lahir);
      formData.append('pekerjaan', data.pekerjaan || '');
      formData.append('status_tanggungan', data.status_tanggungan ? '1' : '0');
      
      if (data.file_ktp) {
        formData.append('file_ktp', data.file_ktp);
      }
      
      // For new record with file uploads
      const createFormData = new FormData();
      createFormData.append('nama', data.nama);
      createFormData.append('hubungan', data.hubungan);
      createFormData.append('tgl_lahir', data.tgl_lahir);
      createFormData.append('pekerjaan', data.pekerjaan || '');
      createFormData.append('status_tanggungan', data.status_tanggungan ? '1' : '0');
      
      if (data.file_ktp) {
        createFormData.append('file_ktp', data.file_ktp);
      }
      
      // For file uploads, use fetch API directly
      fetch(`/karyawan/${karyawan.id}/keluargas`, {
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
          console.error('Error creating keluarga');
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
    }
  };

  const handleEdit = (keluarga: Keluarga) => {
    setData({
      nama: keluarga.nama,
      hubungan: keluarga.hubungan,
      tgl_lahir: keluarga.tgl_lahir,
      pekerjaan: keluarga.pekerjaan || '',
      status_tanggungan: keluarga.status_tanggungan,
      file_ktp: null,
    });
    setEditingId(keluarga.id);
    setShowCreateForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus data keluarga ini?')) {
      destroy(`/karyawan/${karyawan.id}/keluargas/${id}`, {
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
      day: 'numeric'
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Data Keluarga - ${karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Data Keluarga - {karyawan.nama} - {karyawan.nip}
          </h1>
          <p className="text-muted-foreground">
            Kelola data keluarga karyawan {karyawan.nama}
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
            {showCreateForm ? 'Batal' : 'Tambah Keluarga'}
          </Button>
        </div>

        {showCreateForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>{editingId ? 'Edit Data Keluarga' : 'Tambah Data Keluarga'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nama">Nama *</Label>
                    <Input
                      id="nama"
                      name="nama"
                      value={data.nama}
                      onChange={handleInputChange}
                      required
                      placeholder="Nama keluarga"
                    />
                    {errors.nama && (
                      <p className="mt-1 text-sm text-red-500">{errors.nama}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="hubungan">Hubungan *</Label>
                    <Select value={data.hubungan} onValueChange={(value) => handleSelectChange('hubungan', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih hubungan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Suami">Suami</SelectItem>
                        <SelectItem value="Istri">Istri</SelectItem>
                        <SelectItem value="Anak">Anak</SelectItem>
                        <SelectItem value="Saudara">Saudara</SelectItem>
                        <SelectItem value="Ayah">Ayah</SelectItem>
                        <SelectItem value="Ibu">Ibu</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.hubungan && (
                      <p className="mt-1 text-sm text-red-500">{errors.hubungan}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tgl_lahir">Tanggal Lahir *</Label>
                    <Input
                      id="tgl_lahir"
                      name="tgl_lahir"
                      type="date"
                      value={data.tgl_lahir}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.tgl_lahir && (
                      <p className="mt-1 text-sm text-red-500">{errors.tgl_lahir}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="pekerjaan">Pekerjaan</Label>
                    <Input
                      id="pekerjaan"
                      name="pekerjaan"
                      value={data.pekerjaan}
                      onChange={handleInputChange}
                      placeholder="Pekerjaan keluarga"
                    />
                    {errors.pekerjaan && (
                      <p className="mt-1 text-sm text-red-500">{errors.pekerjaan}</p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      id="status_tanggungan"
                      name="status_tanggungan"
                      type="checkbox"
                      checked={data.status_tanggungan}
                      onChange={handleCheckboxChange}
                      className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                    />
                    <Label htmlFor="status_tanggungan">Status Tanggungan</Label>
                  </div>

                  <div>
                    <Label htmlFor="file_ktp">File KTP</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="file_ktp"
                        name="file_ktp"
                        type="file"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {editingId && keluargas.find(k => k.id === editingId)?.file_ktp && (
                        <a 
                          href={`/storage/${keluargas.find(k => k.id === editingId)?.file_ktp}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          <FileText className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    {errors.file_ktp && (
                      <p className="mt-1 text-sm text-red-500">{errors.file_ktp}</p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    Batal
                  </Button>
                  <Button type="submit" disabled={processing}>
                    {processing ? (editingId ? 'Memperbarui...' : 'Menyimpan...') : (editingId ? 'Perbarui Data' : 'Simpan Data')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Data Keluarga</CardTitle>
          </CardHeader>
          <CardContent>
            {keluargas.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Hubungan</TableHead>
                    <TableHead>Tanggal Lahir</TableHead>
                    <TableHead>Pekerjaan</TableHead>
                    <TableHead>Status Tanggungan</TableHead>
                    <TableHead>File</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {keluargas.map((keluarga) => (
                    <TableRow key={keluarga.id}>
                      <TableCell className="font-medium">{keluarga.nama}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
                          {keluarga.hubungan}
                        </span>
                      </TableCell>
                      <TableCell>{formatDate(keluarga.tgl_lahir)}</TableCell>
                      <TableCell>{keluarga.pekerjaan || '-'}</TableCell>
                      <TableCell>
                        {keluarga.status_tanggungan ? (
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                            Ya
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                            Tidak
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {keluarga.file_ktp ? (
                          <a 
                            href={`/storage/${keluarga.file_ktp}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center"
                            title="Lihat File KTP"
                          >
                            <FileText className="h-4 w-4 mr-1" /> KTP
                          </a>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleEdit(keluarga)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleDelete(keluarga.id)}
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
                Belum ada data keluarga untuk karyawan ini
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}