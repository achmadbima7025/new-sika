import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import { Save, ArrowLeft, Calendar, Clock } from 'lucide-react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
  };
}

interface Kehadiran {
  id: number;
  karyawan_id: number;
  tanggal: string;
  jam_masuk: string | null;
  jam_keluar: string | null;
  status_kehadiran: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa' | 'Cuti';
  keterangan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface KehadiranEditProps {
  kehadiran: Kehadiran;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Kehadiran',
    href: '/kehadiran',
  },
  {
    title: 'Edit Kehadiran',
    href: '#',
  },
];

export default function KehadiranEdit({ kehadiran }: KehadiranEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    karyawan_id: kehadiran.karyawan_id,
    tanggal: kehadiran.tanggal,
    jam_masuk: kehadiran.jam_masuk || '',
    jam_keluar: kehadiran.jam_keluar || '',
    status_kehadiran: kehadiran.status_kehadiran,
    keterangan: kehadiran.keterangan || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    put(`/kehadiran/${kehadiran.id}`, {
      preserveScroll: true,
      onSuccess: () => {
        // Form will be reset automatically after successful submission
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Kehadiran - ${kehadiran.karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Edit Kehadiran Karyawan
          </h1>
          <p className="text-muted-foreground">
            Edit data kehadiran untuk {kehadiran.karyawan.nama}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Kehadiran</CardTitle>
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
                      <div className="font-medium">{kehadiran.karyawan.nama}</div>
                      <div className="text-sm text-muted-foreground">
                        {kehadiran.karyawan.nip} - {kehadiran.karyawan.jabatan?.nama || '-'}
                      </div>
                      <input type="hidden" name="karyawan_id" value={kehadiran.karyawan_id} />
                    </div>
                  </div>

                  {/* Tanggal */}
                  <div>
                    <Label htmlFor="tanggal">Tanggal *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="tanggal"
                        type="date"
                        className="pl-10"
                        value={data.tanggal}
                        onChange={(e) => setData('tanggal', e.target.value)}
                        required
                      />
                    </div>
                    {errors.tanggal && (
                      <p className="mt-1 text-sm text-red-500">{errors.tanggal}</p>
                    )}
                  </div>

                  {/* Status Kehadiran */}
                  <div>
                    <Label htmlFor="status_kehadiran">Status Kehadiran *</Label>
                    <Select
                      value={data.status_kehadiran}
                      onValueChange={(value: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa' | 'Cuti') => 
                        setData('status_kehadiran', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih status kehadiran" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Hadir">Hadir</SelectItem>
                        <SelectItem value="Izin">Izin</SelectItem>
                        <SelectItem value="Sakit">Sakit</SelectItem>
                        <SelectItem value="Alpa">Alpa</SelectItem>
                        <SelectItem value="Cuti">Cuti</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.status_kehadiran && (
                      <p className="mt-1 text-sm text-red-500">{errors.status_kehadiran}</p>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {/* Jam Masuk */}
                  <div>
                    <Label htmlFor="jam_masuk">Jam Masuk</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="jam_masuk"
                        type="time"
                        className="pl-10"
                        value={data.jam_masuk}
                        onChange={(e) => setData('jam_masuk', e.target.value)}
                      />
                    </div>
                    {errors.jam_masuk && (
                      <p className="mt-1 text-sm text-red-500">{errors.jam_masuk}</p>
                    )}
                  </div>

                  {/* Jam Keluar */}
                  <div>
                    <Label htmlFor="jam_keluar">Jam Keluar</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="jam_keluar"
                        type="time"
                        className="pl-10"
                        value={data.jam_keluar}
                        onChange={(e) => setData('jam_keluar', e.target.value)}
                      />
                    </div>
                    {errors.jam_keluar && (
                      <p className="mt-1 text-sm text-red-500">{errors.jam_keluar}</p>
                    )}
                  </div>

                  {/* Keterangan */}
                  <div>
                    <Label htmlFor="keterangan">Keterangan</Label>
                    <Textarea
                      id="keterangan"
                      value={data.keterangan}
                      onChange={(e) => setData('keterangan', e.target.value)}
                      placeholder="Tambahkan keterangan tambahan"
                      rows={3}
                    />
                    {errors.keterangan && (
                      <p className="mt-1 text-sm text-red-500">{errors.keterangan}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-4 pt-4">
                <Link href="/kehadiran">
                  <Button type="button" variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Batal
                  </Button>
                </Link>
                <Button type="submit" disabled={processing}>
                  <Save className="mr-2 h-4 w-4" />
                  {processing ? 'Memperbarui...' : 'Perbarui Kehadiran'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}