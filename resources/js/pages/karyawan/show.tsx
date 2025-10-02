import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';

import { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
  Briefcase,
  Building,
  Calendar,
  FileText,
  GraduationCap,
  Home,
  IdCard,
  Mail,
  Pencil,
  Phone,
  Trash2,
  User,
} from 'lucide-react';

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
    title: 'Detail Karyawan',
    href: '#',
  },
];

export default function KaryawanShow({
  karyawan: karyawan,
}: {
  karyawan: { data: Karyawan };
}) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleDelete = () => {
    if (confirm('Apakah Anda yakin ingin menghapus karyawan ini?')) {
      // Inertia.delete(route('karyawan.destroy', karyawan.id));
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="rounded-lg p-4">
        <Head
          title={`Detail Karyawan - ${karyawan.data.nama || 'Tidak tersedia'}`}
        />

        <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Detail Karyawan
            </h1>
            <p className="text-muted-foreground">
              Informasi lengkap tentang{' '}
              {karyawan?.data?.nama || 'tidak tersedia'}
            </p>
          </div>

          <div className="flex gap-2">
            <Link href={`/karyawan/${karyawan.data.id}/edit`}>
              <Button variant="outline">
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </Link>
            <Button
              variant="outline"
              className="text-red-600 hover:text-red-700"
              onClick={handleDelete}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Hapus
            </Button>
          </div>
        </div>

        <Tabs defaultValue="profil" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profil">Profil</TabsTrigger>
            <TabsTrigger value="kontrak">Kontrak</TabsTrigger>
            <TabsTrigger value="pendidikan">Pendidikan</TabsTrigger>
            <TabsTrigger value="keluarga">Keluarga</TabsTrigger>
          </TabsList>

          {/* Tab Profil */}
          <TabsContent value="profil" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Card Profil */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Profil Karyawan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col items-center">
                    <div className="mb-4 rounded-full bg-muted p-4">
                      <User className="h-12 w-12" />
                    </div>
                    <h2 className="text-xl font-bold">
                      {karyawan?.data?.nama || 'Nama tidak tersedia'}
                    </h2>
                    <p className="text-muted-foreground">
                      {karyawan.data?.jabatan?.nama || 'Jabatan tidak tersedia'}
                    </p>

                    <Badge
                      className="mt-2"
                      variant={
                        karyawan.data?.status_karyawan === 'Aktif'
                          ? 'default'
                          : karyawan.data?.status_karyawan === 'Tidak Aktif'
                            ? 'destructive'
                            : 'secondary'
                      }
                    >
                      {karyawan.data?.status_karyawan || '-'}
                    </Badge>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <IdCard className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">NIP:</span>
                      <span className="text-sm">{karyawan.data?.nip || '-'}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <IdCard className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">NIK:</span>
                      <span className="text-sm">{karyawan.data?.nik || '-'}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Tanggal Masuk:</span>
                      <span className="text-sm">
                        {formatDate(karyawan.data?.tanggal_masuk || null)}
                      </span>
                    </div>

                    {karyawan.data?.tanggal_keluar && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Tanggal Keluar:</span>
                        <span className="text-sm">
                          {formatDate(karyawan.data?.tanggal_keluar || null)}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Card Informasi Pribadi */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Informasi Pribadi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Tempat, Tanggal Lahir
                      </h3>
                      <p className="text-sm">
                        {karyawan.data?.tempat_lahir || '-'},{' '}
                        {formatDate(karyawan.data?.tgl_lahir || null)}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Jenis Kelamin
                      </h3>
                      <p className="text-sm">
                        {karyawan.data?.jenis_kelamin === 'L'
                          ? 'Laki-laki'
                          : karyawan.data?.jenis_kelamin === 'P'
                            ? 'Perempuan'
                            : '-'}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Agama
                      </h3>
                      <p className="text-sm">{karyawan.data?.agama || '-'}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Status Pernikahan
                      </h3>
                      <p className="text-sm">
                        {karyawan.data?.status_pernikahan || '-'}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Alamat
                    </h3>
                    <p className="text-sm">{karyawan.data?.alamat || '-'}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">
                          Telepon
                        </h3>
                        <p className="text-sm">{karyawan.data?.telp || '-'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">
                          Email Pribadi
                        </h3>
                        <p className="text-sm">
                          {karyawan.data?.email_pribadi || '-'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Card Informasi Pekerjaan */}
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Pekerjaan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Departemen
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm">
                          {karyawan.data?.departemen?.nama ||
                            'Departemen tidak tersedia'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Jabatan
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm">{karyawan.data.jabatan.nama}</p>
                      </div>
                    </div>
                  </div>

                  {karyawan.data?.atasan_langsung && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Atasan Langsung
                      </h3>
                      <p className="text-sm">
                        {karyawan.data?.atasan_langsung?.nama || 'Tidak tersedia'} (
                        {karyawan.data?.atasan_langsung?.nip || '-'})
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Card Informasi Akun */}
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Akun</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {karyawan.data?.user ? (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Akun Terkait
                      </h3>
                      <p className="text-sm">
                        {karyawan.data?.user?.name || 'Tidak tersedia'} (
                        {karyawan.data?.user?.email || '-'})
                      </p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Akun Terkait
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Tidak ada akun terkait
                      </p>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Dibuat Tanggal
                    </h3>
                    <p className="text-sm">
                      {formatDate(karyawan.data?.created_at || null)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Diperbarui Tanggal
                    </h3>
                    <p className="text-sm">
                      {formatDate(karyawan.data?.updated_at || null)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab Kontrak */}
          <TabsContent value="kontrak">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Kontrak</CardTitle>
                <Link href={`/karyawan/${karyawan.data.id}/kontraks`}>
                  <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Kelola Kontrak
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Lihat dan kelola riwayat kontrak karyawan ini melalui halaman manajemen kontrak.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Pendidikan */}
          <TabsContent value="pendidikan">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Riwayat Pendidikan</CardTitle>
                <Link href={`/karyawan/${karyawan.data.id}/pendidikans`}>
                  <Button variant="outline">
                    <GraduationCap className="mr-2 h-4 w-4" />
                    Kelola Pendidikan
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Lihat dan kelola riwayat pendidikan karyawan ini melalui halaman manajemen pendidikan.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Keluarga */}
          <TabsContent value="keluarga">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Data Keluarga</CardTitle>
                <Link href={`/karyawan/${karyawan.data.id}/keluargas`}>
                  <Button variant="outline">
                    <Home className="mr-2 h-4 w-4" />
                    Kelola Keluarga
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Lihat dan kelola data keluarga karyawan ini melalui halaman manajemen keluarga.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
