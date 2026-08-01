import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">

            <Image
              src="/WhatsApp Image 2026-08-01 at 22.59.28.png"
              alt="MatikaJuara"
              width={55}
              height={55}
              className="rounded-full"
            />

            <div>

              <h1 className="text-2xl font-bold text-blue-700">
                MatikaJuara
              </h1>

              <p className="text-xs text-gray-500">
                Belajar Jadi Juara
              </p>

            </div>

          </div>

          <div className="hidden md:flex gap-8 font-medium text-gray-700">

            <a
              href="#program"
              className="hover:text-blue-600"
            >
              Program
            </a>

            <a
              href="#trial"
              className="hover:text-blue-600"
            >
              Free Trial
            </a>

            <a
              href="#testimoni"
              className="hover:text-blue-600"
            >
              Testimoni
            </a>

            <a
              href="#kontak"
              className="hover:text-blue-600"
            >
              Kontak
            </a>

          </div>

        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section className="pt-40 pb-24 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 px-6">

          <div>

            <span className="bg-yellow-300 text-black px-4 py-2 rounded-full font-semibold">
              GRATIS FREE TRIAL
            </span>

            <h2 className="text-6xl font-extrabold text-white leading-tight mt-6">
              Belajar
              <br />
              Matematika
              <br />
              Jadi Lebih Mudah
            </h2>

            <p className="text-white mt-8 text-xl leading-9">

              Les Privat Online maupun Datang ke Rumah
              untuk SD, SMP, SMA,
              Persiapan TKA,
              dan SNBT.

            </p>

            <div className="flex gap-5 mt-10">

              <a
                href="https://wa.me/628136333417"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 duration-300"
              >
                Daftar Sekarang
              </a>

              <a
                href="#program"
                className="border-2 border-white px-8 py-4 rounded-full font-bold text-white hover:bg-white hover:text-blue-700 duration-300"
              >
                Lihat Program
              </a>

            </div>

          </div>

          <div className="flex justify-center">

  <Image
    src="/hero.png"
    alt="Belajar Matematika"
    width={550}
    height={550}
    priority
    className="drop-shadow-2xl"
  />

</div>

        </div>

      </section>     
       {/* ================= PROGRAM ================= */}

      <section
        id="program"
        className="py-24 bg-white"
      >

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-blue-700">
            Program Belajar
          </h2>

          <p className="text-center text-gray-500 mt-4">
            Pilih program sesuai kebutuhanmu
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="rounded-3xl shadow-xl p-8 hover:-translate-y-2 duration-300">

              <div className="text-5xl">📘</div>

              <h3 className="text-2xl font-bold mt-6">
                Matematika SD
              </h3>

              <p className="mt-4 text-gray-600">
                Belajar konsep dasar matematika dengan metode yang mudah dipahami dan menyenangkan.
              </p>

            </div>

            <div className="rounded-3xl shadow-xl p-8 hover:-translate-y-2 duration-300">

              <div className="text-5xl">📗</div>

              <h3 className="text-2xl font-bold mt-6">
                Matematika SMP
              </h3>

              <p className="mt-4 text-gray-600">
                Fokus meningkatkan nilai sekolah dan persiapan ujian.
              </p>

            </div>

            <div className="rounded-3xl shadow-xl p-8 hover:-translate-y-2 duration-300">

              <div className="text-5xl">📕</div>

              <h3 className="text-2xl font-bold mt-6">
                Matematika SMA
              </h3>

              <p className="mt-4 text-gray-600">
                Persiapan SNBT, TKA, dan pendalaman materi SMA.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= KEUNGGULAN ================= */}

      <section className="bg-blue-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-blue-700">
            Kenapa Memilih MatikaJuara?
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-16">

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-2xl font-bold">👩‍🏫 Guru Berpengalaman</h3>
              <p className="mt-3 text-gray-600">
                Materi disampaikan dengan cara yang mudah dipahami oleh setiap siswa.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-2xl font-bold">🏡 Privat ke Rumah</h3>
              <p className="mt-3 text-gray-600">
                Belajar lebih nyaman tanpa harus keluar rumah.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-2xl font-bold">💻 Online</h3>
              <p className="mt-3 text-gray-600">
                Belajar dari mana saja menggunakan Zoom atau Google Meet.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-2xl font-bold">📈 Fokus Hasil</h3>
              <p className="mt-3 text-gray-600">
                Target utama kami adalah meningkatkan pemahaman dan nilai siswa.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= FREE TRIAL ================= */}

      <section
        id="trial"
        className="py-24 bg-yellow-400"
      >

        <div className="max-w-6xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            🎁 FREE TRIAL
          </h2>

          <p className="mt-6 text-xl">
            Coba belajar GRATIS 1x pertemuan sebelum mendaftar.
          </p>

          <a
            href="https://wa.me/628136333417"
            className="inline-block mt-10 bg-blue-700 text-white px-10 py-5 rounded-full font-bold hover:bg-blue-800"
          >
            Klaim Free Trial
          </a>

        </div>

      </section>     
       {/* ================= TESTIMONI ================= */}

      <section
        id="testimoni"
        className="py-24 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-blue-700">
            Apa Kata Mereka?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="shadow-xl rounded-3xl p-8">
              <p className="text-gray-600 italic">
                "Belajar di MatikaJuara membuat anak saya lebih percaya diri menghadapi ujian."
              </p>
              <h3 className="font-bold mt-6">— Orang Tua Siswa SD</h3>
            </div>

            <div className="shadow-xl rounded-3xl p-8">
              <p className="text-gray-600 italic">
                "Penjelasan mudah dipahami dan nilai matematika saya meningkat."
              </p>
              <h3 className="font-bold mt-6">— Siswa SMP</h3>
            </div>

            <div className="shadow-xl rounded-3xl p-8">
              <p className="text-gray-600 italic">
                "Tutor sangat sabar dan membantu persiapan SNBT."
              </p>
              <h3 className="font-bold mt-6">— Siswa SMA</h3>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="bg-gray-100 py-24">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-blue-700">
            FAQ
          </h2>

          <div className="mt-12 space-y-6">

            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-bold">Apakah tersedia les online?</h3>
              <p className="mt-2 text-gray-600">
                Ya, tersedia melalui Zoom atau Google Meet.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-bold">Apakah bisa privat ke rumah?</h3>
              <p className="mt-2 text-gray-600">
                Bisa, khusus area Batam.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-bold">Apakah ada Free Trial?</h3>
              <p className="mt-2 text-gray-600">
                Ya, tersedia 1 kali pertemuan gratis.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= KONTAK ================= */}

      <section
        id="kontak"
        className="bg-blue-700 text-white py-24"
      >

        <div className="max-w-6xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Hubungi Kami
          </h2>

          <p className="mt-6 text-xl">
            📍 Batam, Kepulauan Riau
          </p>

          <p className="mt-2 text-xl">
            📱 +62 813-6333-417
          </p>

          <a
            href="https://wa.me/628136333417"
            className="inline-block mt-10 bg-yellow-400 text-black px-10 py-5 rounded-full font-bold hover:bg-yellow-300"
          >
            Chat WhatsApp
          </a>

        </div>

      </section>

      {/* Floating WhatsApp */}

      <a
        href="https://wa.me/628136333417"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl"
      >
        💬
      </a>

    </main>
  );
}