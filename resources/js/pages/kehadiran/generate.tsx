import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar } from 'lucide-react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
  };
  departemen?: {
    id: number;
    nama: string;
    kode: string;
  };
}

interface GenerateKehadiranProps {
  karyawans: Karyawan[];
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
    title: 'Generate Kehadiran',
    href: '#',
  },
];

export default function GenerateKehadiran({ karyawans }: GenerateKehadiranProps) {
  const { data, setData, post, processing, errors } = useForm({
    tanggal: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
    karyawan_ids: [] as number[],
    status: 'Alpa' as 'Hadir' | 'Izin' | 'Sakit' | 'Alpa' | 'Cuti',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    post('/kehadiran/generate', {
      preserveScroll: true,
      onSuccess: () => {
        // Reset form after successful submission
      },
    });
  };

  // Toggle karyawan selection
  const toggleKaryawan = (karyawanId: number) => {
    if (data.karyawan_ids.includes(karyawanId)) {
      setData('karyawan_ids', data.karyawan_ids.filter(id => id !== karyawanId));
    } else {
      setData('karyawan_ids', [...data.karyawan_ids, karyawanId]);
    }
  };

  // Select all karyawans
  const selectAll = () => {
    setData('karyawan_ids', karyawans.map(k => k.id));
  };

  // Deselect all karyawans
  const deselectAll = () => {
    setData('karyawan_ids', []);
  };

  // Toggle select all
  const toggleSelectAll = () => {
    if (data.karyawan_ids.length === karyawans.length) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title="Generate Kehadiran Massal" />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Generate Kehadiran Massal
          </h1>
          <p className="text-muted-foreground">
            Buat data kehadiran untuk banyak karyawan sekaligus
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Generate Kehadiran</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Tanggal Selection */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="tanggal">Tanggal Kehadiran *</Label>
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

                <div>
                  <Label htmlFor="status">Status Awal *</Label>
                  <Select
                    value={data.status}
                    onValueChange={(value: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa' | 'Cuti') => 
                      setData('status', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih status awal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hadir">Hadir</SelectItem>
                      <SelectItem value="Izin">Izin</SelectItem>
                      <SelectItem value="Sakit">Sakit</SelectItem>
                      <SelectItem value="Alpa">Alpa</SelectItem>
                      <SelectItem value="Cuti">Cuti</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="mt-1 text-sm text-red-500">{errors.status}</p>
                  )}
                </div>
              </div>

              {/* Karyawan Selection */}
              <div>
                <div className="flex items-center justify-between">
                  <Label>Pilih Karyawan</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={toggleSelectAll}
                  >
                    {data.karyawan_ids.length === karyawans.length ? 'Batal Pilih Semua' : 'Pilih Semua'}
                  </Button>
                </div>
                
                <div className="mt-2 max-h-96 overflow-y-auto rounded-md border">
                  <div className="divide-y">
                    {karyawans.map((karyawan) => (
                      <div 
                        key={karyawan.id} 
                        className="flex items-center justify-between p-3 hover:bg-muted"
                      >
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id={`karyawan-${karyawan.id}`}
                            checked={data.karyawan_ids.includes(karyawan.id)}
                            onCheckedChange={() => toggleKaryawan(karyawan.id)}
                          />
                          <Label 
                            htmlFor={`karyawan-${karyawan.id}`}
                            className="cursor-pointer"
                          >
                            <div className="font-medium">{karyawan.nama}</div>
                            <div className="text-sm text-muted-foreground">
                              {karyawan.nip} - {karyawan.jabatan?.nama || '-'} 
                              {karyawan.departemen ? ` (${karyawan.departemen.kode})` : ''}
                            </div>
                          </Label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {errors.karyawan_ids && (
                  <p className="mt-1 text-sm text-red-500">{errors.karyawan_ids}</p>
                )}
              </div>

              {/* Selected Count */}
              <div className="rounded-md bg-muted p-3 text-center">
                <p className="text-sm font-medium">
                  {data.karyawan_ids.length} dari {karyawans.length} karyawan dipilih
                </p>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-4 pt-4">
                <Link href="/kehadiran">
                  <Button type="button" variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Batal
                  </Button>
                </Link>
                <Button 
                  type="submit" 
                  disabled={processing || data.karyawan_ids.length === 0}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {processing ? 'Menghasilkan...' : 'Generate Kehadiran'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}