import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import { Save, ArrowLeft, Calendar, AlertCircle } from 'lucide-react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
  };
}

interface Cuti {
  id: number;
  karyawan_id: number;
  jenis_cuti: 'Tahunan' | 'Sakit' | 'Hamil/Melahirkan' | 'Besar' | 'Kecil' | 'Keagamaan' | 'Lainnya';
  tanggal_mulai: string;
  tanggal_selesai: string;
  lama_cuti: number;
  keterangan: string | null;
  status: 'Diajukan' | 'Disetujui' | 'Ditolak' | 'Dibatalkan';
  tanggal_pengajuan: string;
  disetujui_oleh: number | null;
  catatan_penolakan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface CutiEditProps {
  cuti: Cuti;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Cuti',
    href: '/cuti',
  },
  {
    title: 'Edit Pengajuan Cuti',
    href: '#',
  },
];

export default function CutiEdit({ cuti }: CutiEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    karyawan_id: cuti.karyawan_id,
    jenis_cuti: cuti.jenis_cuti,
    tanggal_mulai: cuti.tanggal_mulai,
    tanggal_selesai: cuti.tanggal_selesai,
    lama_cuti: cuti.lama_cuti,
    keterangan: cuti.keterangan || '',
    status: cuti.status,
    tanggal_pengajuan: cuti.tanggal_pengajuan,
    disetujui_oleh: cuti.disetujui_oleh,
    catatan_penolakan: cuti.catatan_penolakan || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    put(`/cuti/${cuti.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Form will be reset automatically after successful submission
      },
    });
  };

  // Calculate duration when dates change
  const calculateDuration = () => {
    if (data.tanggal_mulai && data.tanggal_selesai) {
      const start = new Date(data.tanggal_mulai);
      const end = new Date(data.tanggal_selesai);
      
      // Calculate the difference in days
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end date
      
      return diffDays;
    }
    return 1;
  };

  // Update lama_cuti when dates change
  const handleDateChange = (field: 'tanggal_mulai' | 'tanggal_selesai', value: string) => {
    setData(field, value);
    
    // Update lama_cuti
    setTimeout(() => {
      const duration = calculateDuration();
      setData('lama_cuti', duration);
    }, 0);
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Pengajuan Cuti - ${cuti.karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Edit Pengajuan Cuti
          </h1>
          <p className="text-muted-foreground">
            Edit data pengajuan cuti {cuti.karyawan.nama}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Pengajuan Cuti</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Left Column */}
                <div className="space-y-4">
                  {/* Karyawan Information */}
                  <div>
                    <Label htmlFor="karyawan">Karyawan</Label>
                    <div className="mt-1 rounded-md border bg-muted p-3">
                      <div className="font-medium">{cuti.karyawan.nama}</div>
                      <div className="text-sm text-muted-foreground">
                        {cuti.karyawan.nip} - {cuti.karyawan.jabatan?.nama || '-'}
                      </div>
                      <input type="hidden" name="karyawan_id" value={cuti.karyawan_id} />
                    </div>
                  </div>

                  {/* Jenis Cuti */}
                  <div>
                    <Label htmlFor="jenis_cuti">Jenis Cuti *</Label>
                    <Select
                      value={data.jenis_cuti}
                      onValueChange={(value: 'Tahunan' | 'Sakit' | 'Hamil/Melahirkan' | 'Besar' | 'Kecil' | 'Keagamaan' | 'Lainnya') => setData('jenis_cuti', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis cuti" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tahunan">Tahunan</SelectItem>
                        <SelectItem value="Sakit">Sakit</SelectItem>
                        <SelectItem value="Hamil/Melahirkan">Hamil/Melahirkan</SelectItem>
                        <SelectItem value="Besar">Besar</SelectItem>
                        <SelectItem value="Kecil">Kecil</SelectItem>
                        <SelectItem value="Keagamaan">Keagamaan</SelectItem>
                        <SelectItem value="Lainnya">Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.jenis_cuti && (
                      <p className="mt-1 text-sm text-red-500">{errors.jenis_cuti}</p>
                    )}
                  </div>

                  {/* Tanggal Mulai */}
                  <div>
                    <Label htmlFor="tanggal_mulai">Tanggal Mulai *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="tanggal_mulai"
                        type="date"
                        className="pl-10"
                        value={data.tanggal_mulai}
                        onChange={(e) => handleDateChange('tanggal_mulai', e.target.value)}
                        required
                      />
                    </div>
                    {errors.tanggal_mulai && (
                      <p className="mt-1 text-sm text-red-500">{errors.tanggal_mulai}</p>
                    )}
                  </div>

                  {/* Tanggal Selesai */}
                  <div>
                    <Label htmlFor="tanggal_selesai">Tanggal Selesai *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="tanggal_selesai"
                        type="date"
                        className="pl-10"
                        value={data.tanggal_selesai}
                        onChange={(e) => handleDateChange('tanggal_selesai', e.target.value)}
                        required
                      />
                    </div>
                    {errors.tanggal_selesai && (
                      <p className="mt-1 text-sm text-red-500">{errors.tanggal_selesai}</p>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {/* Lama Cuti */}
                  <div>
                    <Label htmlFor="lama_cuti">Lama Cuti (Hari) *</Label>
                    <Input
                      id="lama_cuti"
                      type="number"
                      min="1"
                      value={data.lama_cuti}
                      onChange={(e) => setData('lama_cuti', parseInt(e.target.value) || 1)}
                      required
                    />
                    <p className="mt-1 text-sm text-muted-foreground">
                      Durasi cuti akan dihitung secara otomatis saat Anda mengubah tanggal
                    </p>
                    {errors.lama_cuti && (
                      <p className="mt-1 text-sm text-red-500">{errors.lama_cuti}</p>
                    )}
                  </div>

                  {/* Status */}
                  <div>
                    <Label htmlFor="status">Status *</Label>
                    <Select
                      value={data.status}
                      onValueChange={(value: 'Diajukan' | 'Disetujui' | 'Ditolak' | 'Dibatalkan') => setData('status', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Diajukan">Diajukan</SelectItem>
                        <SelectItem value="Disetujui">Disetujui</SelectItem>
                        <SelectItem value="Ditolak">Ditolak</SelectItem>
                        <SelectItem value="Dibatalkan">Dibatalkan</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.status && (
                      <p className="mt-1 text-sm text-red-500">{errors.status}</p>
                    )}
                  </div>

                  {/* Tanggal Pengajuan */}
                  <div>
                    <Label htmlFor="tanggal_pengajuan">Tanggal Pengajuan *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="tanggal_pengajuan"
                        type="date"
                        className="pl-10"
                        value={data.tanggal_pengajuan}
                        onChange={(e) => setData('tanggal_pengajuan', e.target.value)}
                        required
                      />
                    </div>
                    {errors.tanggal_pengajuan && (
                      <p className="mt-1 text-sm text-red-500">{errors.tanggal_pengajuan}</p>
                    )}
                  </div>

                  {/* Keterangan */}
                  <div>
                    <Label htmlFor="keterangan">Keterangan</Label>
                    <Textarea
                      id="keterangan"
                      value={data.keterangan}
                      onChange={(e) => setData('keterangan', e.target.value)}
                      placeholder="Tambahkan keterangan tambahan tentang pengajuan cuti"
                      rows={3}
                    />
                    {errors.keterangan && (
                      <p className="mt-1 text-sm text-red-500">{errors.keterangan}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Approval Information */}
              {cuti.disetujui_oleh && (
                <Card className="border-dashed">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <AlertCircle className="h-5 w-5" />
                      Informasi Persetujuan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="disetujui_oleh">Disetujui Oleh</Label>
                        <Input
                          id="disetujui_oleh"
                          value={data.disetujui_oleh || ''}
                          onChange={(e) => setData('disetujui_oleh', e.target.value ? parseInt(e.target.value) : null)}
                          placeholder="ID karyawan yang menyetujui"
                          type="number"
                        />
                        {errors.disetujui_oleh && (
                          <p className="mt-1 text-sm text-red-500">{errors.disetujui_oleh}</p>
                        )}
                      </div>
                      
                      <div>
                        <Label htmlFor="catatan_penolakan">Catatan Penolakan</Label>
                        <Textarea
                          id="catatan_penolakan"
                          value={data.catatan_penolakan}
                          onChange={(e) => setData('catatan_penolakan', e.target.value)}
                          placeholder="Catatan penolakan atau informasi tambahan"
                          rows={3}
                        />
                        {errors.catatan_penolakan && (
                          <p className="mt-1 text-sm text-red-500">{errors.catatan_penolakan}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Form Actions */}
              <div className="flex justify-end gap-4 pt-4">
                <Link href="/cuti">
                  <Button type="button" variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Batal
                  </Button>
                </Link>
                <Button type="submit" disabled={processing}>
                  <Save className="mr-2 h-4 w-4" />
                  {processing ? 'Memperbarui...' : 'Perbarui Pengajuan Cuti'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}