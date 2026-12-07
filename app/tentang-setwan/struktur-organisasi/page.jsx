import HeaderPages from '@/components/custom/header-pages'
import { prisma } from '@/lib/db';

export const revalidate = 0;

export const generateMetadata = () => {
    return {
        title: 'Struktur Organisasi | DPRK WAROPEN',
    };
};

const StrukturOragnisasiPage = async () => {
  let data = null;

  try {
    data = await prisma.setwan.findFirst();
  } catch (error) {
  }

  return (
    <>
      <HeaderPages title={"Struktur Organisasi"} />
      <div className="w-full flex justify-center px-4 py-6 md:px-8 md:py-10">
        {data?.urlImageStrukturOrganisasi ? (
          <div className="w-full max-w-6xl overflow-hidden rounded-xl border border-app-line bg-app-surface p-2 md:p-4">
            <img
              src={`/api/struktur/image/${data.urlImageStrukturOrganisasi}`}
              alt="Struktur Organisasi Sekretariat DPRK Waropen"
              className="w-full max-h-[85vh] h-auto object-contain mx-auto"
            />
          </div>
        ) : (
          <p className="text-center text-zinc-500 py-12">
            Data struktur organisasi belum tersedia.
          </p>
        )}
      </div>
    </>
  );
};

export default StrukturOragnisasiPage;