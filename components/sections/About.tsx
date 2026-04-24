export default function About() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold text-foreground mb-2">Tentang</h2>
            <div className="w-12 h-1 bg-primary rounded-full"></div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="prose prose-invert max-w-none space-y-6">
              <p className="text-lg text-foreground/80 leading-relaxed">
                Saya adalah profesional digital yang terinspirasi oleh AI dengan passion untuk menciptakan sistem digital yang terorganisir dan fungsional. Dengan pengalaman di manajemen administratif, pemrosesan data, dan desain visual, saya membantu organisasi menyederhanakan alur kerja dan meningkatkan kejelasan operasional.
              </p>
              
              <p className="text-lg text-foreground/80 leading-relaxed">
                Pendekatan saya menggabungkan keahlian praktis lapangan dengan alat AI terkini untuk memaksimalkan efisiensi dan akurasi. Baik mengorganisir dokumen yang tersebar ke dalam sistem yang dapat dicari, memvalidasi dan membersihkan dataset kompleks, atau merancang antarmuka yang intuitif, saya fokus pada pengiriman hasil yang solid secara teknis dan berpusat pada pengguna.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed">
                Saya percaya pada kekuatan pemikiran terstruktur, perhatian detail yang teliti, dan desain berpusat pada manusia. Semua pekerjaan saya telah ditinjau dan disempurnakan secara menyeluruh untuk memastikan memenuhi standar kualitas dan keandalan tertinggi.
              </p>

              <p className="text-sm text-secondary italic font-medium mt-8">
                &quot;Solusi Digital, Desain, dan AI dalam Satu Sistem.&quot; <br/>
                <span className="text-foreground/50 not-italic">(Solusi Digital, Desain, dan AI dalam Satu Sistem)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
