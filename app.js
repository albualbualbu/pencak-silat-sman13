// Data Anggota
const membersData = [
  { id: 1, name: 'Robby Cahya Pratam', belt: 'Warga', class: 'Lulus Tahun 2025', description: 'Gogogo', image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop' },
  { id: 2, name: 'Muhammad Fauzan', belt: 'Warga', class: 'Lulus Tahun 2026', description: 'Walawe', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
  { id: 3, name: 'Rizki Gilang Ramadhan', belt: 'Warga', class: 'Lulus Tahun 2024', description: 'Galah Galih Galuh', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { id: 4, name: 'Indri Isna Wati', belt: 'Warga', class: 'Lulus Tahun 2024', description: 'Anjay', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
];

const achievementsData = [
  { id: 1, title: 'Juara 1 Porprov Lampung', year: '2024', category: 'Tanding Putra', description: 'Meraih medali emas pada kategori tanding putra kelas C', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop' },
  { id: 2, title: 'Juara 2 Kejurnas Pencak Silat', year: '2023', category: 'Seni Tunggal Putri', description: 'Perak untuk penampilan seni tunggal yang memukau', image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&h=600&fit=crop' },
  { id: 3, title: 'Juara 1 O2SN Kota', year: '2024', category: 'Tanding Putri', description: 'Dominasi penuh di olimpiade olahraga siswa nasional tingkat kota', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop' },
];

const eventsData = [
  { id: 1, name: 'Latihan Rutin Mingguan', date: 'Senin', time: '16:00', location: 'Lapangan SMAN 13', description: 'Hanya untuk siswa yang sudah mendapatkan sabuk', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop' },
  { id: 2, name: 'Latihan Rutin Mingguan', date: 'Rabu', time: '16:00', location: 'Lapangan SMAN 13', description: 'Latihan fisik yang wajib diikuti semua siswa', image: 'https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=800&h=600&fit=crop' },
  { id: 3, name: 'Latihan Rutin Mingguan', date: 'Sabtu', time: '14:00', location: 'Lapangan SMAN 13', description: 'Latihan prestasi yang wajib diikuti semua siswa', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop' },
];

class PencakSilatWebsite {
  constructor() {
    this.currentPage = 'beranda';
    this.mobileMenuOpen = false;
    this.init();
  }

  init() {
    this.render();
    this.attachEventListeners();
  }

  changePage(page) {
    this.currentPage = page;
    this.mobileMenuOpen = false;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.render();
  }

  attachEventListeners() {
    document.querySelectorAll('[data-page]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = e.currentTarget.dataset.page;
        this.changePage(page);
      });
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
    }
  }

  renderHeader() {
    const navItems = [
      { id: 'beranda', label: 'Beranda', icon: '✨' },
      { id: 'sejarah', label: 'Sejarah', icon: '📖' },
      { id: 'anggota', label: 'Anggota', icon: '👥' },
      { id: 'prestasi', label: 'Prestasi', icon: '🏆' },
      { id: 'kegiatan', label: 'Kegiatan', icon: '📅' }
    ];

    const activeClass = (page) => this.currentPage === page 
      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50 scale-105' 
      : 'bg-slate-800/50 text-emerald-300 hover:bg-slate-700/50 hover:text-emerald-200';

    return `
      <header class="relative z-50 bg-slate-900/80 backdrop-blur-xl border-b border-emerald-500/20 sticky top-0 shadow-2xl">
        <div class="container mx-auto px-6 py-5">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4 group cursor-pointer">
              <div class="relative">
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                <div class="relative w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-xl">
                  <span class="text-white text-3xl">🛡️</span>
                </div>
              </div>
              <div>
                <h1 class="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">PENCAK SILAT</h1>
                <p class="text-emerald-300 text-sm font-semibold tracking-wide">SMAN 13 Bandar Lampung</p>
              </div>
            </div>
            
            <nav class="hidden md:flex space-x-2">
              ${navItems.map(item => `
                <button data-page="${item.id}" class="px-5 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center space-x-2 ${activeClass(item.id)}">
                  <span>${item.icon}</span>
                  <span>${item.label}</span>
                </button>
              `).join('')}
            </nav>

            <button id="mobile-menu-btn" class="md:hidden p-3 bg-slate-800/50 rounded-xl text-emerald-400 hover:bg-slate-700/50 transition-all text-2xl">
              ${this.mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          ${this.mobileMenuOpen ? `
            <nav class="md:hidden mt-4 pb-4 space-y-2 animate-slide-down">
              ${navItems.map(item => `
                <button data-page="${item.id}" class="w-full px-5 py-3 rounded-xl font-bold transition-all duration-300 flex items-center space-x-3 ${activeClass(item.id)}">
                  <span class="text-xl">${item.icon}</span>
                  <span>${item.label}</span>
                </button>
              `).join('')}
            </nav>
          ` : ''}
        </div>
      </header>
    `;
  }

  renderBeranda() {
    return `
      <div class="space-y-12">
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950 border border-emerald-500/30 shadow-2xl">
          <div class="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=1600&h=800&fit=crop" alt="Hero" class="w-full h-full object-cover opacity-30" />
            <div class="absolute inset-0 bg-gradient-to-r from-slate-900 via-emerald-950/95 to-transparent"></div>
          </div>
          
          <div class="relative p-12 md:p-16">
            <div class="max-w-3xl">
              <div class="flex items-center space-x-3 mb-6">
                <span class="text-5xl">⚔️</span>
                <span class="text-emerald-400 font-bold text-lg uppercase tracking-wider">Ekstrakurikuler Unggulan</span>
              </div>
              <h1 class="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
                Membentuk<br/>
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Karakter Juara</span>
              </h1>
              <p class="text-xl text-gray-300 mb-8 leading-relaxed">
                Bergabunglah dengan kami dalam perjalanan mengasah kemampuan bela diri tradisional Indonesia, 
                membentuk disiplin, dan meraih prestasi gemilang.
              </p>
              <div class="flex flex-wrap gap-4">
                <button data-page="anggota" class="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70 transform hover:scale-105 transition-all flex items-center space-x-2">
                  <span>👥</span>
                  <span>Gabung Sekarang</span>
                </button>
                <button data-page="prestasi" class="px-8 py-4 bg-slate-800/80 backdrop-blur text-emerald-300 rounded-xl font-bold border border-emerald-500/30 hover:bg-slate-700/80 transform hover:scale-105 transition-all flex items-center space-x-2">
                  <span>🏆</span>
                  <span>Lihat Prestasi</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid md:grid-cols-4 gap-6">
          ${[
            { icon: '👥', value: '50+', label: 'Anggota Aktif', color: 'from-emerald-500 to-teal-500' },
            { icon: '🏆', value: '15+', label: 'Prestasi Diraih', color: 'from-amber-500 to-orange-500' },
            { icon: '🎯', value: '2012', label: 'Tahun Berdiri', color: 'from-blue-500 to-cyan-500' },
            { icon: '⭐', value: '6', label: 'Pelatih Aktif', color: 'from-purple-500 to-pink-500' },
          ].map(stat => `
            <div class="group relative overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur border border-emerald-500/20 p-6 hover:border-emerald-500/50 transition-all hover:scale-105">
              <div class="absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div class="text-5xl mb-4">${stat.icon}</div>
              <div class="text-4xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r ${stat.color}">${stat.value}</div>
              <div class="text-gray-400 font-semibold">${stat.label}</div>
            </div>
          `).join('')}
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          ${[
            { icon: '🛡️', title: 'Teknik Profesional', desc: 'Belajar dari pelatih bersertifikat nasional dengan pengalaman kompetisi tingkat tinggi', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop' },
            { icon: '⭐', title: 'Prestasi Gemilang', desc: 'Raih medali emas dan perak di berbagai kompetisi regional hingga nasional', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=400&fit=crop' },
            { icon: '👥', title: 'Komunitas Solid', desc: 'Bergabung dengan keluarga besar pesilat SMAN 13 yang suportif dan kompetitif', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&h=400&fit=crop' },
          ].map(feature => `
            <div class="group relative overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur border border-emerald-500/20 hover:border-emerald-500/50 transition-all">
              <div class="relative h-48 overflow-hidden">
                <img src="${feature.image}" alt="${feature.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
              </div>
              <div class="p-6">
                <div class="text-4xl mb-4">${feature.icon}</div>
                <h3 class="text-2xl font-bold text-white mb-3">${feature.title}</h3>
                <p class="text-gray-400">${feature.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderSejarah() {
    const timeline = [
      { year: '2015', title: 'Awal Perjalanan', desc: 'Didirikan oleh 12 siswa yang memiliki passion terhadap seni bela diri tradisional Indonesia. Latihan dimulai dengan fasilitas seadanya namun semangat membara.', image: 'https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=800&h=500&fit=crop' },
      { year: '2017', title: 'Berkembang Pesat', desc: 'Bergabungnya pelatih profesional berlisensi dan penambahan anggota hingga 30 orang. Mulai ikut kompetisi tingkat kota.', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=500&fit=crop' },
      { year: '2020', title: 'Prestasi Pertama', desc: 'Meraih medali pertama di kompetisi O2SN tingkat kota. Momentum kebangkitan dan pembuktian diri.', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=500&fit=crop' },
      { year: '2024', title: 'Era Keemasan', desc: 'Juara 1 Porprov Lampung dan berbagai prestasi gemilang lainnya. Menjadi salah satu ekstrakurikuler terbaik di Lampung dengan 50+ anggota aktif.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop' },
    ];

    return `
      <div class="space-y-8">
        <div class="text-center mb-12">
          <div class="text-6xl mb-4">📖</div>
          <h2 class="text-5xl font-black text-white mb-4">Sejarah Kami</h2>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">Perjalanan panjang ekstrakurikuler Pencak Silat SMAN 13 Bandar Lampung</p>
        </div>

        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-emerald-500"></div>
          
          ${timeline.map(item => `
            <div class="relative pl-20 pb-12 group">
              <div class="absolute left-0 top-0 w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-500/50 group-hover:scale-110 transition-transform">
                ${item.year}
              </div>
              
              <div class="bg-slate-900/50 backdrop-blur rounded-2xl overflow-hidden border border-emerald-500/20 hover:border-emerald-500/50 transition-all group-hover:scale-[1.02]">
                <div class="md:flex">
                  <div class="md:w-2/5 relative overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div class="md:w-3/5 p-8">
                    <h3 class="text-3xl font-bold text-white mb-4">${item.title}</h3>
                    <p class="text-gray-400 text-lg leading-relaxed">${item.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="grid md:grid-cols-2 gap-6 mt-12">
          <div class="bg-gradient-to-br from-emerald-900/50 to-teal-900/50 backdrop-blur rounded-2xl p-8 border border-emerald-500/30">
            <div class="text-5xl mb-4">🎯</div>
            <h3 class="text-2xl font-bold text-white mb-4">Visi Kami</h3>
            <p class="text-gray-300 text-lg leading-relaxed">
              Menjadi ekstrakurikuler Pencak Silat terbaik yang membentuk generasi berprestasi, berkarakter, dan mencintai budaya bangsa.
            </p>
          </div>
          <div class="bg-gradient-to-br from-teal-900/50 to-emerald-900/50 backdrop-blur rounded-2xl p-8 border border-emerald-500/30">
            <div class="text-5xl mb-4">✨</div>
            <h3 class="text-2xl font-bold text-white mb-4">Misi Kami</h3>
            <p class="text-gray-300 text-lg leading-relaxed">
              Melatih siswa dengan teknik profesional, membentuk karakter disiplin, dan meraih prestasi gemilang di tingkat nasional.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  renderAnggota() {
    return `
      <div>
        <div class="text-center mb-12">
          <div class="text-6xl mb-4">👥</div>
          <h2 class="text-5xl font-black text-white mb-2">Anggota Kami</h2>
          <p class="text-xl text-gray-400">Pesilat berbakat SMAN 13 Bandar Lampung</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${membersData.map(member => `
            <div class="group relative overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur border border-emerald-500/20 hover:border-emerald-500/50 transition-all hover:scale-105">
              <div class="relative h-64 overflow-hidden">
                <img src="${member.image}" alt="${member.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div class="absolute top-4 right-4 px-3 py-1 bg-emerald-500/90 backdrop-blur rounded-full text-white text-sm font-bold">
                  ${member.belt}
                </div>
              </div>
              
              <div class="p-6">
                <h3 class="text-xl font-bold text-white mb-1">${member.name}</h3>
                <p class="text-emerald-400 text-sm mb-2">${member.class}</p>
                <p class="text-gray-500 text-sm">Bergabung: ${member.joinDate}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderPrestasi() {
    return `
      <div>
        <div class="text-center mb-12">
          <div class="text-6xl mb-4">🏆</div>
          <h2 class="text-5xl font-black text-white mb-2">Prestasi Kami</h2>
          <p class="text-xl text-gray-400">Pencapaian membanggakan yang telah diraih</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          ${achievementsData.map(achievement => `
            <div class="group relative overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur border border-emerald-500/20 hover:border-emerald-500/50 transition-all hover:scale-105">
              <div class="relative h-56 overflow-hidden">
                <img src="${achievement.image}" alt="${achievement.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                <div class="absolute top-4 right-4 text-5xl">🏆</div>
              </div>
              
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span class="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-bold">${achievement.year}</span>
                  <span class="text-gray-500 text-sm">${achievement.category}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-3">${achievement.title}</h3>
                <p class="text-gray-400 text-sm">${achievement.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderKegiatan() {
    return `
      <div>
        <div class="text-center mb-12">
          <div class="text-6xl mb-4">📅</div>
          <h2 class="text-5xl font-black text-white mb-2">Jadwal & Kegiatan</h2>
          <p class="text-xl text-gray-400">Agenda dan kegiatan ekstrakurikuler</p>
        </div>

        <div class="space-y-6">
          ${eventsData.map(event => `
            <div class="group relative overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur border border-emerald-500/20 hover:border-emerald-500/50 transition-all hover:scale-[1.02]">
              <div class="md:flex">
                <div class="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                  <img src="${event.image}" alt="${event.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div class="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-transparent to-transparent"></div>
                </div>
                
                <div class="md:w-3/5 p-8">
                  <h3 class="text-3xl font-bold text-white mb-4">${event.name}</h3>
                  <p class="text-gray-400 mb-6">${event.description}</p>
                  <div class="space-y-3">
                    <div class="flex items-center space-x-3 text-emerald-400">
                      <span class="text-xl">📅</span>
                      <span class="font-semibold">${event.date}</span>
                    </div>
                    <div class="flex items-center space-x-3 text-emerald-400">
                      <span class="text-xl">🕐</span>
                      <span class="font-semibold">Pukul ${event.time} WIB</span>
                    </div>
                    <div class="flex items-center space-x-3 text-emerald-400">
                      <span class="text-xl">📍</span>
                      <span class="font-semibold">${event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderFooter() {
    return `
      <footer class="relative z-10 bg-slate-900/80 backdrop-blur-xl border-t border-emerald-500/20 mt-20 py-12">
        <div class="container mx-auto px-6">
          <div class="flex flex-col items-center text-center">
            <div class="flex items-center space-x-3 mb-6">
              <span class="text-5xl">🛡️</span>
              <div>
                <h3 class="text-2xl font-black text-white">Pencak Silat SMAN 13</h3>
                <p class="text-emerald-400 text-sm">Bandar Lampung</p>
              </div>
            </div>
            <p class="text-gray-400 text-lg mb-4">Membentuk Karakter, Mengukir Prestasi</p>
            <p class="text-gray-600 text-sm">© 2026 Ekstrakurikuler Pencak Silat. Semua Hak Dilindungi.</p>
          </div>
        </div>
      </footer>
    `;
  }

  render() {
    const app = document.getElementById('app');
    
    let pageContent = '';
    switch(this.currentPage) {
      case 'beranda': pageContent = this.renderBeranda(); break;
      case 'sejarah': pageContent = this.renderSejarah(); break;
      case 'anggota': pageContent = this.renderAnggota(); break;
      case 'prestasi': pageContent = this.renderPrestasi(); break;
      case 'kegiatan': pageContent = this.renderKegiatan(); break;
      default: pageContent = this.renderBeranda();
    }

    app.innerHTML = `
      <div class="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
        <div class="fixed inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div class="absolute top-40 right-20 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
          <div class="absolute bottom-20 left-1/3 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
        </div>

        ${this.renderHeader()}

        <main class="relative z-10 container mx-auto px-6 py-12 animate-fade-in">
          ${pageContent}
        </main>

        ${this.renderFooter()}
      </div>
    `;

    setTimeout(() => this.attachEventListeners(), 0);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PencakSilatWebsite();

});
