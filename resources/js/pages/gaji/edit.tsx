import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';
import { Save, ArrowLeft } from 'lucide-react';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
  jabatan?: {
    id: number;
    nama: string;
    gaji_pokok: number;
  };
}

interface Gaji {
  id: number;
  karyawan_id: number;
  periode: string;
  gaji_pokok: number;
  tunjangan_jabatan: number;
  tunjangan_transport: number;
  tunjangan_makan: number;
  tunjangan_lain: number;
  lembur: number;
  pajak: number;
  bpjs_kesehatan: number;
  bpjs_ketenagakerjaan: number;
  potongan_lain: number;
  total_gaji: number;
  status_pembayaran: 'Pending' | 'Dibayar' | 'Gagal';
  tanggal_pembayaran: string | null;
  keterangan: string | null;
  created_at: string;
  updated_at: string;
  karyawan: Karyawan;
}

interface GajiEditProps {
  gaji: Gaji;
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
    title: 'Edit Gaji',
    href: '#',
  },
];

export default function GajiEdit({ gaji }: GajiEditProps) {
  const { data, setData, put, processing, errors } = useForm({
    karyawan_id: gaji.karyawan_id,
    periode: gaji.periode,
    gaji_pokok: gaji.gaji_pokok,
    tunjangan_jabatan: gaji.tunjangan_jabatan,
    tunjangan_transport: gaji.tunjangan_transport,
    tunjangan_makan: gaji.tunjangan_makan,
    tunjangan_lain: gaji.tunjangan_lain,
    lembur: gaji.lembur,
    pajak: gaji.pajak,
    bpjs_kesehatan: gaji.bpjs_kesehatan,
    bpjs_ketenagakerjaan: gaji.bpjs_ketenagakerjaan,
    potongan_lain: gaji.potongan_lain,
    total_gaji: gaji.total_gaji,
    status_pembayaran: gaji.status_pembayaran,
    tanggal_pembayaran: gaji.tanggal_pembayaran || '',
    keterangan: gaji.keterangan || '',
  });

  // Calculate total gaji when any financial field changes
  const calculateTotalGaji = () => {
    const income = 
      Number(data.gaji_pokok) +
      Number(data.tunjangan_jabatan) +
      Number(data.tunjangan_transport) +
      Number(data.tunjangan_makan) +
      Number(data.tunjangan_lain) +
      Number(data.lembur);
      
    const deductions = 
      Number(data.pajak) +
      Number(data.bpjs_kesehatan) +
      Number(data.bpjs_ketenagakerjaan) +
      Number(data.potongan_lain);
      
    return income - deductions;
  };

  // Update calculated fields when dependent fields change
  const handleFinancialChange = (name: keyof typeof data, value: string) => {
    setData(name, value);
    
    // Recalculate total gaji
    setTimeout(() => {
      setData('total_gaji', calculateTotalGaji());
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ensure total_gaji is calculated before submitting
    const finalData = {
      ...data,
      total_gaji: calculateTotalGaji()
    };
    
    put(`/gaji/${gaji.id}`, {
      ...finalData,
      preserveScroll: true,
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-xl p-4">
        <Head title={`Edit Gaji - ${gaji.karyawan.nama}`} />

        <div className="py-4">
          <h1 className="text-2xl font-bold tracking-tight">
            Edit Gaji Karyawan
          </h1>
          <p className="text-muted-foreground">
            Edit data gaji untuk {gaji.karyawan.nama}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Gaji</CardTitle>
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
                      <div className="font-medium">{gaji.karyawan.nama}</div>
                      <div className="text-sm text-muted-foreground">
                        {gaji.karyawan.nip} - {gaji.karyawan.jabatan?.nama || '-'}
                      </div>
                      <input type="hidden" name="karyawan_id" value={gaji.karyawan_id} />
                    </div>
                  </div>

                  {/* Periode */}
                  <div>
                    <Label htmlFor="periode">Periode *</Label>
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

                  {/* Gaji Pokok */}
                  <div>
                    <Label htmlFor="gaji_pokok">Gaji Pokok *</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="gaji_pokok"
                        type="number"
                        className="pl-10"
                        value={data.gaji_pokok}
                        onChange={(e) => handleFinancialChange('gaji_pokok', e.target.value)}
                        required
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.gaji_pokok && (
                      <p className="mt-1 text-sm text-red-500">{errors.gaji_pokok}</p>
                    )}
                  </div>

                  {/* Tunjangan Jabatan */}
                  <div>
                    <Label htmlFor="tunjangan_jabatan">Tunjangan Jabatan</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="tunjangan_jabatan"
                        type="number"
                        className="pl-10"
                        value={data.tunjangan_jabatan}
                        onChange={(e) => handleFinancialChange('tunjangan_jabatan', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.tunjangan_jabatan && (
                      <p className="mt-1 text-sm text-red-500">{errors.tunjangan_jabatan}</p>
                    )}
                  </div>

                  {/* Tunjangan Transport */}
                  <div>
                    <Label htmlFor="tunjangan_transport">Tunjangan Transport</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="tunjangan_transport"
                        type="number"
                        className="pl-10"
                        value={data.tunjangan_transport}
                        onChange={(e) => handleFinancialChange('tunjangan_transport', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.tunjangan_transport && (
                      <p className="mt-1 text-sm text-red-500">{errors.tunjangan_transport}</p>
                    )}
                  </div>

                  {/* Tunjangan Makan */}
                  <div>
                    <Label htmlFor="tunjangan_makan">Tunjangan Makan</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="tunjangan_makan"
                        type="number"
                        className="pl-10"
                        value={data.tunjangan_makan}
                        onChange={(e) => handleFinancialChange('tunjangan_makan', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.tunjangan_makan && (
                      <p className="mt-1 text-sm text-red-500">{errors.tunjangan_makan}</p>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {/* Tunjangan Lain */}
                  <div>
                    <Label htmlFor="tunjangan_lain">Tunjangan Lain</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="tunjangan_lain"
                        type="number"
                        className="pl-10"
                        value={data.tunjangan_lain}
                        onChange={(e) => handleFinancialChange('tunjangan_lain', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.tunjangan_lain && (
                      <p className="mt-1 text-sm text-red-500">{errors.tunjangan_lain}</p>
                    )}
                  </div>

                  {/* Lembur */}
                  <div>
                    <Label htmlFor="lembur">Lembur</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="lembur"
                        type="number"
                        className="pl-10"
                        value={data.lembur}
                        onChange={(e) => handleFinancialChange('lembur', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.lembur && (
                      <p className="mt-1 text-sm text-red-500">{errors.lembur}</p>
                    )}
                  </div>

                  {/* Pajak */}
                  <div>
                    <Label htmlFor="pajak">Pajak (PPh 21)</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="pajak"
                        type="number"
                        className="pl-10"
                        value={data.pajak}
                        onChange={(e) => handleFinancialChange('pajak', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.pajak && (
                      <p className="mt-1 text-sm text-red-500">{errors.pajak}</p>
                    )}
                  </div>

                  {/* BPJS Kesehatan */}
                  <div>
                    <Label htmlFor="bpjs_kesehatan">BPJS Kesehatan</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="bpjs_kesehatan"
                        type="number"
                        className="pl-10"
                        value={data.bpjs_kesehatan}
                        onChange={(e) => handleFinancialChange('bpjs_kesehatan', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.bpjs_kesehatan && (
                      <p className="mt-1 text-sm text-red-500">{errors.bpjs_kesehatan}</p>
                    )}
                  </div>

                  {/* BPJS Ketenagakerjaan */}
                  <div>
                    <Label htmlFor="bpjs_ketenagakerjaan">BPJS Ketenagakerjaan</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="bpjs_ketenagakerjaan"
                        type="number"
                        className="pl-10"
                        value={data.bpjs_ketenagakerjaan}
                        onChange={(e) => handleFinancialChange('bpjs_ketenagakerjaan', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.bpjs_ketenagakerjaan && (
                      <p className="mt-1 text-sm text-red-500">{errors.bpjs_ketenagakerjaan}</p>
                    )}
                  </div>

                  {/* Potongan Lain */}
                  <div>
                    <Label htmlFor="potongan_lain">Potongan Lain</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="potongan_lain"
                        type="number"
                        className="pl-10"
                        value={data.potongan_lain}
                        onChange={(e) => handleFinancialChange('potongan_lain', e.target.value)}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.potongan_lain && (
                      <p className="mt-1 text-sm text-red-500">{errors.potongan_lain}</p>
                    )}
                  </div>

                  {/* Total Gaji */}
                  <div>
                    <Label htmlFor="total_gaji">Total Gaji</Label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        Rp
                      </span>
                      <Input
                        id="total_gaji"
                        type="number"
                        className="pl-10 font-bold text-lg"
                        value={calculateTotalGaji()}
                        readOnly
                        disabled
                      />
                    </div>
                    {errors.total_gaji && (
                      <p className="mt-1 text-sm text-red-500">{errors.total_gaji}</p>
                    )}
                  </div>
                </div>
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

              {/* Status Pembayaran */}
              <div>
                <Label htmlFor="status_pembayaran">Status Pembayaran</Label>
                <Select
                  value={data.status_pembayaran}
                  onValueChange={(value: 'Pending' | 'Dibayar' | 'Gagal') => setData('status_pembayaran', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih status pembayaran" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Dibayar">Dibayar</SelectItem>
                    <SelectItem value="Gagal">Gagal</SelectItem>
                  </SelectContent>
                </Select>
                {errors.status_pembayaran && (
                  <p className="mt-1 text-sm text-red-500">{errors.status_pembayaran}</p>
                )}
              </div>

              {/* Tanggal Pembayaran */}
              {data.status_pembayaran === 'Dibayar' && (
                <div>
                  <Label htmlFor="tanggal_pembayaran">Tanggal Pembayaran</Label>
                  <Input
                    id="tanggal_pembayaran"
                    type="date"
                    value={data.tanggal_pembayaran}
                    onChange={(e) => setData('tanggal_pembayaran', e.target.value)}
                  />
                  {errors.tanggal_pembayaran && (
                    <p className="mt-1 text-sm text-red-500">{errors.tanggal_pembayaran}</p>
                  )}
                </div>
              )}

              {/* Form Actions */}
              <div className="flex justify-end gap-4 pt-4">
                <Link href="/gaji">
                  <Button type="button" variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Batal
                  </Button>
                </Link>
                <Button type="submit" disabled={processing}>
                  <Save className="mr-2 h-4 w-4" />
                  {processing ? 'Memperbarui...' : 'Perbarui Gaji'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}