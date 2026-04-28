// CogniKids — translations
// Add new locales by extending this object. Keys must match across locales.

export const translations = {
  en: {
    nav: {
      games: 'Games',
      rewards: 'Rewards',
      parents: 'Parents',
      download: 'Download',
      cta: 'Get the app',
    },
    hero: {
      pill: 'For curious kids 5–10',
      titleA: 'Smart play that grows',
      titleB: 'clever little minds.',
      sub: 'CogniKids turns daily brain workouts into a game. Four cognitive skills, real progress, and a parent dashboard you’ll actually open.',
      trustStrong: 'Loved by 50,000+ families',
      trustSmall: '★★★★★ 4.9 average rating',
    },
    mockup: {
      hi: 'Hi, Lina!',
      level: 'Level 7 · Explorer',
      streak: '🔥 12',
      xp: 'XP 340 / 500',
      coins: '🪙 128',
      section: 'Today’s Games',
      cards: ['Odd One Out', 'Pattern', 'Memory', 'Quick Math'],
      cta: 'Play Now',
      xpBadge: { strong: '+25 XP', small: 'Nice streak!' },
      coinBadge: { strong: '+5 Coins', small: 'Keep going' },
    },
    badges: {
      appStoreSmall: 'Download on',
      appStoreStrong: 'App Store',
      googleSmall: 'Get it on',
      googleStrong: 'Google Play',
    },
    games: {
      eyebrow: '4 Games · 1 Big Brain',
      title: 'Four ways to train, endlessly fun to play.',
      sub: 'Every game targets a different cognitive skill — and kids barely notice they’re learning.',
      items: [
        { name: 'Odd One Out', skill: 'Reasoning', desc: 'Spot the one that doesn’t belong and train sharp thinking.' },
        { name: 'Pattern Complete', skill: 'Logic', desc: 'Find the missing piece and unlock the pattern.' },
        { name: 'Memory Cards', skill: 'Memory', desc: 'Match the pairs and grow a super memory.' },
        { name: 'Quick Math', skill: 'Math', desc: 'Solve fast, score big, level up those number skills.' },
      ],
    },
    showcase: {
      eyebrow: 'A peek inside',
      title: 'The app, in your child’s hands.',
      sub: 'Real screens from CogniKids — colorful, calm, and built for little fingers.',
      captions: [
        'Pick a skill to train',
        'Spot the odd one out',
        'Track weekly progress',
        'Earn coins, unlock avatars',
        'Personalize the profile',
      ],
    },
    rewards: {
      eyebrow: 'Progress & Rewards',
      title: 'Every answer earns something awesome.',
      sub: 'Kids stay motivated with XP, levels, coins, and daily streaks. It’s the thrill of a game, tuned for real learning.',
      list: [
        '100+ challenges to unlock',
        'Shop with coins kids earn themselves',
        'Daily streaks build healthy habits',
      ],
      items: [
        { label: 'XP', desc: 'Earn experience with every correct answer.' },
        { label: 'Levels', desc: 'Level up and unlock new challenges.' },
        { label: 'Coins', desc: 'Collect coins to spend in the shop.' },
        { label: 'Streaks', desc: 'Play daily to keep the streak alive.' },
      ],
    },
    parents: {
      eyebrow: 'Parent Dashboard',
      title: 'See the progress. Skip the screen-time guilt.',
      sub: 'A calm, clear view of how your child is growing — what they played, which skills improved, and where to cheer them on next.',
      list: [
        'Track progress across all four skills',
        'Weekly insights, delivered gently',
        'Set healthy play-time limits',
        'Celebrate milestones together',
      ],
      floaters: [
        { strong: 'Weekly summary', small: 'Skills at a glance' },
        { strong: 'AI insights', small: '3 tips this week' },
      ],
    },
    social: {
      eyebrow: 'Loved by parents',
      title: 'Real reviews from real families.',
      items: [
        {
          quote: 'My 7-year-old asks for CogniKids before cartoons now. The streak system really keeps her coming back.',
          name: 'Elif K.',
          role: 'Parent of Lina, 7',
        },
        {
          quote: 'I love the parent dashboard. I can see exactly which skills my son is improving without hovering over him.',
          name: 'Marcus T.',
          role: 'Parent of Noah, 9',
        },
        {
          quote: 'Finally an app that feels fun for kids and safe for parents. No weird ads, no nonsense.',
          name: 'Ayşe D.',
          role: 'Parent of Deniz, 6',
        },
      ],
    },
    cta: {
      eyebrow: 'Ready to play smart?',
      title: 'Give curious kids a brain-boost they’ll ask for.',
      sub: 'Free to download. Works in English and Türkçe. No clutter, no creepy ads.',
      fine: ['✓ Safe for ages 5–10', '✓ Parent-approved', '✓ No in-game ads'],
    },
    nav2: {
      privacy: 'Privacy Policy',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: April 28, 2026',
      sections: [
        {
          heading: '1. Application Owner',
          content: 'CogniKids is developed and operated by CogniKids. For questions or requests regarding this policy, please contact us at:',
          extra: 'cognikidsapp@gmail.com',
        },
        {
          heading: '2. Data We Collect',
          list: [
            'Parent email address (for login)',
            'Google account information (if Google Sign-In is used)',
            'Child name, age, and avatar selection (profile setup)',
            'Game session data: score, XP, coins, combo, game type, date',
          ],
        },
        {
          heading: '3. Purpose of Data Use',
          list: [
            'Account management',
            'Tracking child progress',
            'Providing performance summaries to parents',
          ],
        },
        {
          heading: '4. Data Storage',
          list: [
            'Supabase (secure cloud infrastructure, EU/US servers)',
            'On-device AsyncStorage (local caching)',
          ],
        },
        {
          heading: '5. Third-Party Sharing',
          list: [
            'Supabase (infrastructure provider) — not used for advertising or marketing',
            'Google (only for authentication when Google Sign-In is chosen)',
            'No other third-party sharing',
          ],
        },
        {
          heading: '6. Children\'s Privacy (COPPA / KVKK)',
          list: [
            'Accounts are created by a parent or guardian',
            'Only the account holder can access child data',
            'Parental consent is required for users under 13',
            'No behavioral advertising is conducted',
          ],
        },
        {
          heading: '7. Data Deletion',
          content: 'When a user deletes their account, all associated data is permanently removed. For deletion requests:',
          extra: 'cognikidsapp@gmail.com',
        },
        {
          heading: '8. Contact',
          content: 'For questions about this privacy policy:',
          extra: 'cognikidsapp@gmail.com',
        },
      ],
    },
    footer: {
      product: 'Product',
      productLinks: ['Games', 'Rewards', 'Parent Dashboard'],
      company: 'Company',
      companyLinks: ['About', 'Careers', 'Contact'],
      support: 'Support',
      supportLinks: ['Help Center', 'Privacy', 'Terms'],
      language: 'Language',
      languageLinks: ['English', 'Türkçe'],
      copyright: '© 2026 CogniKids. Made for curious minds.',
    },
  },

  tr: {
    nav: {
      games: 'Oyunlar',
      rewards: 'Ödüller',
      parents: 'Ebeveynler',
      download: 'İndir',
      cta: 'Uygulamayı al',
    },
    hero: {
      pill: 'Meraklı çocuklar için 5–10 yaş',
      titleA: 'Akıllı oyunla büyüyen',
      titleB: 'küçük zekâlar.',
      sub: 'CogniKids günlük zihin egzersizlerini oyuna dönüştürür. Dört bilişsel beceri, gerçek ilerleme ve gerçekten açacağınız bir ebeveyn paneli.',
      trustStrong: '50.000+ aile tarafından seviliyor',
      trustSmall: '★★★★★ 4,9 ortalama puan',
    },
    mockup: {
      hi: 'Merhaba, Lina!',
      level: 'Seviye 7 · Kâşif',
      streak: '🔥 12',
      xp: 'XP 340 / 500',
      coins: '🪙 128',
      section: 'Bugünün Oyunları',
      cards: ['Farklı Olan', 'Desen', 'Hafıza', 'Hızlı Matematik'],
      cta: 'Hemen Oyna',
      xpBadge: { strong: '+25 XP', small: 'Süper seri!' },
      coinBadge: { strong: '+5 Altın', small: 'Devam et' },
    },
    badges: {
      appStoreSmall: 'İndirin',
      appStoreStrong: 'App Store',
      googleSmall: 'Edinin',
      googleStrong: 'Google Play',
    },
    games: {
      eyebrow: '4 Oyun · 1 Koca Beyin',
      title: 'Eğlenirken çalışan dört farklı beceri.',
      sub: 'Her oyun farklı bir bilişsel beceriyi geliştirir; çocuklar öğrendiklerini fark bile etmez.',
      items: [
        { name: 'Farklı Olan', skill: 'Mantık Yürütme', desc: 'Aralarında olmaması gerekeni bul, keskin düşünmeyi geliştir.' },
        { name: 'Deseni Tamamla', skill: 'Mantık', desc: 'Eksik parçayı bul, deseni çöz.' },
        { name: 'Hafıza Kartları', skill: 'Hafıza', desc: 'Eşleri eşleştir, süper bir hafıza geliştir.' },
        { name: 'Hızlı Matematik', skill: 'Matematik', desc: 'Hızlı çöz, yüksek puan al, sayılarla seviye atla.' },
      ],
    },
    showcase: {
      eyebrow: 'Uygulamadan kareler',
      title: 'CogniKids, çocuğunuzun elinde.',
      sub: 'Gerçek ekranlar — renkli, sakin ve küçük parmaklar için tasarlandı.',
      captions: [
        'Geliştireceğin beceriyi seç',
        'Farklı olanı bul',
        'Haftalık ilerlemeyi takip et',
        'Altın kazan, avatar aç',
        'Profili kişiselleştir',
      ],
    },
    rewards: {
      eyebrow: 'İlerleme ve Ödüller',
      title: 'Her doğru cevap harika bir ödül kazandırır.',
      sub: 'Çocuklar XP, seviyeler, altınlar ve günlük serilerle motive olur. Oyunun heyecanı, gerçek öğrenmeye uyarlandı.',
      list: [
        'Açılacak 100+ bölüm',
        'Kendi kazandıkları altınlarla mağaza',
        'Günlük seriler sağlıklı alışkanlıklar kurar',
      ],
      items: [
        { label: 'XP', desc: 'Her doğru cevapta deneyim kazanın.' },
        { label: 'Seviyeler', desc: 'Seviye atlayın ve yeni bölümlerin kilidini açın.' },
        { label: 'Altınlar', desc: 'Mağazada harcayacağınız altınları toplayın.' },
        { label: 'Seriler', desc: 'Her gün oynayın ve seriyi koruyun.' },
      ],
    },
    parents: {
      eyebrow: 'Ebeveyn Paneli',
      title: 'İlerlemeyi görün. Ekran süresi suçluluğunu unutun.',
      sub: 'Çocuğunuzun gelişimini sakin ve net bir şekilde görün — neler oynadı, hangi beceriler ilerledi ve onu nerede destekleyebilirsiniz.',
      list: [
        'Dört becerideki ilerlemeyi takip edin',
        'Haftalık içgörüler, nazikçe',
        'Sağlıklı oyun süresi sınırları belirleyin',
        'Önemli anları birlikte kutlayın',
      ],
      floaters: [
        { strong: 'Haftalık özet', small: 'Beceriler bir bakışta' },
        { strong: 'AI içgörüler', small: 'Bu hafta 3 öneri' },
      ],
    },
    social: {
      eyebrow: 'Ebeveynler tarafından sevildi',
      title: 'Gerçek ailelerden gerçek yorumlar.',
      items: [
        {
          quote: '7 yaşındaki kızım artık çizgi filmden önce CogniKids istiyor. Seri sistemi onu gerçekten geri getiriyor.',
          name: 'Elif K.',
          role: 'Lina’nın annesi, 7',
        },
        {
          quote: 'Ebeveyn paneline bayılıyorum. Oğlumun hangi becerilerde ilerlediğini başında durmadan görebiliyorum.',
          name: 'Marcus T.',
          role: 'Noah’nın babası, 9',
        },
        {
          quote: 'Sonunda çocuklara eğlenceli, ebeveynlere güvenli gelen bir uygulama. Tuhaf reklamlar yok, saçmalık yok.',
          name: 'Ayşe D.',
          role: 'Deniz’in annesi, 6',
        },
      ],
    },
    cta: {
      eyebrow: 'Akıllı oynamaya hazır mısınız?',
      title: 'Meraklı çocuklara isteyerek geri dönecekleri bir zihin desteği verin.',
      sub: 'Ücretsiz indirilir. İngilizce ve Türkçe çalışır. Karmaşa yok, rahatsız edici reklam yok.',
      fine: ['✓ 5–10 yaş için güvenli', '✓ Ebeveyn onaylı', '✓ Oyun içi reklam yok'],
    },
    nav2: {
      privacy: 'Gizlilik Politikası',
    },
    privacy: {
      title: 'Gizlilik Politikası',
      lastUpdated: 'Son güncelleme: 28 Nisan 2026',
      sections: [
        {
          heading: '1. Uygulama Sahibi',
          content: 'CogniKids, CogniKids tarafından geliştirilmekte ve işletilmektedir. Bu politikayla ilgili sorularınız için bizimle iletişime geçin:',
          extra: 'cognikidsapp@gmail.com',
        },
        {
          heading: '2. Toplanan Veriler',
          list: [
            'Ebeveyn e-posta adresi (giriş için)',
            'Google hesabı bilgileri (Google ile giriş tercih edilirse)',
            'Çocuk adı, yaşı ve avatar seçimi (profil kurulumu)',
            'Oyun oturumu verileri: skor, XP, altın, kombo, oyun türü, tarih',
          ],
        },
        {
          heading: '3. Verilerin Kullanım Amacı',
          list: [
            'Hesap yönetimi',
            'Çocuğun ilerleme takibi',
            'Ebeveyne performans özeti sunma',
          ],
        },
        {
          heading: '4. Veri Saklama',
          list: [
            'Supabase (güvenli bulut altyapısı, AB/ABD sunucular)',
            'Cihaz üzerinde AsyncStorage (lokal önbellekleme)',
          ],
        },
        {
          heading: '5. Üçüncü Taraf Paylaşımı',
          list: [
            'Supabase (altyapı sağlayıcı) — reklam veya pazarlama amaçlı kullanılmaz',
            'Google (yalnızca Google ile giriş seçildiğinde kimlik doğrulama için)',
            'Başka üçüncü taraf paylaşımı yapılmaz',
          ],
        },
        {
          heading: '6. Çocuk Gizliliği (COPPA / KVKK)',
          list: [
            'Hesap ebeveyn veya vasi tarafından açılır',
            'Çocuk verilerine yalnızca hesap sahibi erişir',
            '13 yaş altı kullanıcılar için ebeveyn onayı beklenmektedir',
            'Davranışsal reklam yapılmaz',
          ],
        },
        {
          heading: '7. Veri Silme',
          content: 'Kullanıcı hesabını sildiğinde tüm ilişkili veriler kalıcı olarak kaldırılır. Silme talebi için:',
          extra: 'cognikidsapp@gmail.com',
        },
        {
          heading: '8. İletişim',
          content: 'Bu gizlilik politikasıyla ilgili sorularınız için:',
          extra: 'cognikidsapp@gmail.com',
        },
      ],
    },
    footer: {
      product: 'Ürün',
      productLinks: ['Oyunlar', 'Ödüller', 'Ebeveyn Paneli'],
      company: 'Şirket',
      companyLinks: ['Hakkımızda', 'Kariyer', 'İletişim'],
      support: 'Destek',
      supportLinks: ['Yardım Merkezi', 'Gizlilik', 'Şartlar'],
      language: 'Dil',
      languageLinks: ['English', 'Türkçe'],
      copyright: '© 2026 CogniKids. Meraklı zihinler için yapıldı.',
    },
  },
};
