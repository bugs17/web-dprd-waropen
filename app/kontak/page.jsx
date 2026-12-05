import HeaderPages from '@/components/custom/header-pages'
import { prisma } from '@/lib/db'
import { headers } from 'next/headers'

export const revalidate = 0;

const KontakPage = async () => {
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const protocol = headersList.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const websiteUrl = host ? `${protocol}://${host}` : '#';

  let kontak = null;
  try {
    kontak = await prisma.kontak.findFirst({
      orderBy: { id: 'desc' },
    });
  } catch (error) {
    console.error('Gagal mengambil data kontak:', error);
  }

  return (
    <>
      <HeaderPages title={"Kontak"} />
      <div className='flex flex-col gap-2 items-center justify-center w-full lg:p-20 mb-10 lg:mb-0'>
        <p className='lg:font-semibold lg:text-lg text-base text-app-ink'>Alamat Sekretariat DPRK Waropen :</p>
        <p className='font-mono lg:text-lg text-base text-app-ink'>{kontak?.alamat || "-"}</p>
        <p className='font-mono lg:text-lg text-base text-app-ink'>Telp. {kontak?.telp || "-"}</p>
        <p className='font-mono lg:text-lg text-sm text-app-ink'>
          Email : <a className='text-blue-400' href={`mailto:${kontak?.email || "#"}`}>{kontak?.email || "-"}</a>
        </p>
        <p className='font-mono lg:text-lg text-sm text-app-ink'>
          Website : <a className='text-blue-400' target='_blank' rel='noopener noreferrer' href={websiteUrl}>{host || "-"}</a>
        </p>
      </div>
    </>
  )
}

export default KontakPage