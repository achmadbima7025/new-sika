import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
    gaji_pokok: number;
  };
  departemen?: {
    id: number;
    nama: string;
    kode: string;
  };
}

interface GenerateGajiProps {
  karyawans: Karyawan[];
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
  {
    title: 'Manajemen Gaji',
    href: '/gaji',
  },
  {
    title: 'Generate Gaji',
    href: '#',
  },
];

export default function GenerateGaji({ karyawans }: GenerateGajiProps) {
  const { data, setData, post, processing, errors } = useForm({
    periode: new Date().toISOString().slice(0, 7), // Current month in YYYY-MM format
    karyawan_ids: [] as number[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    post('/gaji/generate', {
      ...data,
      preserveScroll: true,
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
        <Head title="Generate Gaji Massal" />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Generate Gaji Massal
          </h1>
          <p className="text-muted-foreground">
            Buat data gaji untuk banyak karyawan sekaligus
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Generate Gaji</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Periode Selection */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <Label htmlFor="periode">Periode Gaji *</Label>
                  <Input
                    id="periode"
                    type="month"
                    value={data.periode}
                    onChange={(e) => setData('periode', e.target.value)}
                    required
                  />
                  {errors.periode && (
                    <p className="mt-1 text-sm text-red-500">{errors.periode}</p>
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
                
                <div className="mt-2 space-y-2">
                  {karyawans.map((karyawan) => (
                    <div 
                      key={karyawan.id} 
                      className="flex items-center justify-between rounded-md border p-3 hover:bg-muted"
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
                      <div className="text-sm text-muted-foreground">
                        {karyawan.jabatan?.gaji_pokok ? 
                          new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          }).format(karyawan.jabatan.gaji_pokok) : 
                          '-'
                        }
                      </div>
                    </div>
                  ))}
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
                <Link href="/gaji">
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
                  {processing ? 'Menghasilkan...' : 'Generate Gaji'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}