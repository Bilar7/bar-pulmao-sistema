function sanitize(obj) {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch(e) {
    return obj;
  }
}

function app() {
  return {
    currentUser: null,
    currentBarId: '',
    darkMode: true,
    voiceEnabled: true,
    voiceGender: 'masculina',
    voiceAccent: 'pt-PT',
    currentLang: 'pt',

    loginUsername: '', loginSenha: '', loginError: '',
    showSignup: false, suNome: '', suUsername: '', suSenha: '', suBarName: 'BAR PULMÃO', signupError: '',
    showActivate: false, acUsername: '', acCode: '', activateError: '',
    showProfile: false, profNome: '', profTelefone: '', profUsername: '', profSenha: '',
    view: 'dashboard',
    selectedDate: '',
    toasts: [],
    confirmDialog: { show: false, message: '', onConfirm: null },
    printContext: { type: null, date: null },

    categories: [
      'Cerveja', 'Sidra', 'Refrigerante', 'Energético', 'Água', 'Sumo', 
      'Whisky', 'Gin', 'Vodka', 'Licor', 'Vinho', 'Bebida Espirituosa', 
      'Cocktails & Doses', 'Petiscos', 'Outro'
    ],
    newCategoryInput: '',
    showNewCategoryModal: false,

    employees: [],
    products: [],
    daily: {},
    attendance: [],
    notifications: [],
    auditLogs: [],
    settings: {
      barName: 'BAR PULMÃO',
      tagline: 'Gestão simples. Controle total.',
      horaEntrada: '08:00',
      horaSaida: '17:00',
      lateWarningEnabled: true,
      stockMinimoPadrao: 10
    },

    db: null,
    isCloudLoaded: false,

    entradaInputs: {},
    editingEntrada: {}, entradaEditInputs: {},
    remInputs: {}, editingRem: {},
    stockIniInputs: {}, editingStockIni: {},
    
    // Edição de Funcionários
    editingUser: null, editUserNome: '', editUserUsername: '', editUserCode: '', editUserPhone: '',
    
    // Cadastro e Edição de Produtos Completa
    newProdName: '', newProdCategory: 'Cerveja', newProdQtyInicial: '', newProdPrice: '', newProdStockMin: '',
    editingProduct: null, editProdName: '', editProdCategory: 'Cerveja', editPrice: '', editStockMin: '',
    
    newUserNome: '', newUserUsername: '', newUserTelefone: '',
    lastGeneratedCode: '', lastGeneratedUsername: '',
    reportRange: 'today', reportStart: '', reportEnd: '',

    defaultCatalog: function() {
      return [
        {id:'p_2m_gd', name:'2M Grande', category:'Cerveja', price:40, stockMinimo:20, active:true, status:'active'},
        {id:'p_2m_lt', name:'2M Lata', category:'Cerveja', price:35, stockMinimo:20, active:true, status:'active'},
        {id:'p_2m_tx', name:'2M Txoti', category:'Cerveja', price:30, stockMinimo:15, active:true, status:'active'},
        {id:'p_man_gd', name:'Manica Grande', category:'Cerveja', price:45, stockMinimo:15, active:true, status:'active'},
        {id:'p_man_lt', name:'Manica a lata', category:'Cerveja', price:40, stockMinimo:15, active:true, status:'active'},
        {id:'p_preta_gd', name:'Laurentina Preta Grande', category:'Cerveja', price:45, stockMinimo:10, active:true, status:'active'},
        {id:'p_preta_pq', name:'Laurentina Preta Pequena', category:'Cerveja', price:35, stockMinimo:10, active:true, status:'active'},
        {id:'p_clara_gd', name:'Laurentina Clara', category:'Cerveja', price:40, stockMinimo:10, active:true, status:'active'},
        {id:'p_heineken_gf', name:'Heineken Garrafa', category:'Cerveja', price:90, stockMinimo:10, active:true, status:'active'},
        {id:'p_heineken_lt', name:'Heineken a lata', category:'Cerveja', price:80, stockMinimo:10, active:true, status:'active'},
        {id:'p_corona', name:'Corona Extra', category:'Cerveja', price:100, stockMinimo:10, active:true, status:'active'},
        {id:'p_txilar_gf', name:'Txilar a garrafa', category:'Cerveja', price:40, stockMinimo:15, active:true, status:'active'},
        {id:'p_impala_gf', name:'Impala a garrafa', category:'Cerveja', price:30, stockMinimo:15, active:true, status:'active'},
        {id:'p_impala_lt', name:'Impala a lata', category:'Cerveja', price:25, stockMinimo:15, active:true, status:'active'},
        {id:'p_lite', name:'Castle Lite', category:'Cerveja', price:45, stockMinimo:10, active:true, status:'active'},
        {id:'p_stella', name:'Stella Artois', category:'Cerveja', price:90, stockMinimo:10, active:true, status:'active'},
        {id:'p_budweiser', name:'Budweiser', category:'Cerveja', price:80, stockMinimo:10, active:true, status:'active'},
        {id:'p_windhoek', name:'Windhoek Lager', category:'Cerveja', price:75, stockMinimo:10, active:true, status:'active'},
        {id:'p_flying_fish', name:'Flying Fish Lemon', category:'Cerveja', price:50, stockMinimo:10, active:true, status:'active'},
        {id:'p_savana_dry', name:'Savana Dry', category:'Sidra', price:70, stockMinimo:10, active:true, status:'active'},
        {id:'p_savana_light', name:'Savana Light', category:'Sidra', price:70, stockMinimo:10, active:true, status:'active'},
        {id:'p_brutal', name:'Brutal Fruit', category:'Sidra', price:70, stockMinimo:10, active:true, status:'active'},
        {id:'p_hunters_dry', name:"Hunter's Dry", category:'Sidra', price:65, stockMinimo:10, active:true, status:'active'},
        {id:'p_hunters_gold', name:"Hunter's Gold", category:'Sidra', price:65, stockMinimo:10, active:true, status:'active'},
        {id:'p_bernini', name:'Bernini', category:'Sidra', price:65, stockMinimo:10, active:true, status:'active'},
        {id:'p_smirnoff_spin', name:'Smirnoff Spin', category:'Sidra', price:75, stockMinimo:10, active:true, status:'active'},
        {id:'p_smirnoff_storm', name:'Smirnoff Storm', category:'Sidra', price:75, stockMinimo:10, active:true, status:'active'},
        {id:'p_coca_lt', name:'Coca-Cola Lata', category:'Refrigerante', price:25, stockMinimo:15, active:true, status:'active'},
        {id:'p_coca_1l', name:'Coca-Cola 1L', category:'Refrigerante', price:50, stockMinimo:10, active:true, status:'active'},
        {id:'p_coca_2l', name:'Coca-Cola 2L', category:'Refrigerante', price:80, stockMinimo:10, active:true, status:'active'},
        {id:'p_fanta_lt', name:'Fanta Laranja Lata', category:'Refrigerante', price:25, stockMinimo:15, active:true, status:'active'},
        {id:'p_sprite_lt', name:'Sprite Lata', category:'Refrigerante', price:25, stockMinimo:15, active:true, status:'active'},
        {id:'p_sparletta', name:'Sparletta Lata', category:'Refrigerante', price:25, stockMinimo:10, active:true, status:'active'},
        {id:'p_tonica', name:'Schweppes Tónica', category:'Refrigerante', price:35, stockMinimo:10, active:true, status:'active'},
        {id:'p_redbull', name:'Red Bull Energy Drink', category:'Energético', price:100, stockMinimo:10, active:true, status:'active'},
        {id:'p_dragon', name:'Dragon Energy Drink', category:'Energético', price:50, stockMinimo:10, active:true, status:'active'},
        {id:'p_switch', name:'Switch Energy', category:'Energético', price:40, stockMinimo:10, active:true, status:'active'},
        {id:'p_agua_500', name:'Água Mineral Namaacha 500ml', category:'Água', price:25, stockMinimo:20, active:true, status:'active'},
        {id:'p_agua_15', name:'Água Mineral Namaacha 1.5L', category:'Água', price:50, stockMinimo:10, active:true, status:'active'},
        {id:'p_compal_1l', name:'Sumo Compal 1L', category:'Sumo', price:90, stockMinimo:10, active:true, status:'active'},
        {id:'p_santal_1l', name:'Sumo Santal 1L', category:'Sumo', price:90, stockMinimo:10, active:true, status:'active'},
        {id:'p_jw_red', name:'Johnnie Walker Red Label (Dose)', category:'Whisky', price:120, stockMinimo:5, active:true, status:'active'},
        {id:'p_jw_black', name:'Johnnie Walker Black Label (Dose)', category:'Whisky', price:200, stockMinimo:5, active:true, status:'active'},
        {id:'p_jameson', name:'Jameson Irish Whiskey (Dose)', category:'Whisky', price:150, stockMinimo:5, active:true, status:'active'},
        {id:'p_jack_daniels', name:"Jack Daniel's (Dose)", category:'Whisky', price:180, stockMinimo:5, active:true, status:'active'},
        {id:'p_smirnoff_vodka', name:'Vodka Smirnoff (Dose)', category:'Vodka', price:80, stockMinimo:5, active:true, status:'active'},
        {id:'p_gordons_gin', name:"Gordon's London Dry Gin (Dose)", category:'Gin', price:90, stockMinimo:5, active:true, status:'active'},
        {id:'p_tanqueray', name:'Tanqueray Gin (Dose)', category:'Gin', price:160, stockMinimo:5, active:true, status:'active'},
        {id:'p_amarula', name:'Amarula Cream (Dose)', category:'Licor', price:100, stockMinimo:5, active:true, status:'active'},
        {id:'p_jager', name:'Jägermeister (Dose)', category:'Licor', price:120, stockMinimo:5, active:true, status:'active'},
        {id:'p_vinho_tinto', name:'Vinho Tinto D. Ermelinda (Garrafa)', category:'Vinho', price:550, stockMinimo:5, active:true, status:'active'},
        {id:'p_vinho_branco', name:'Vinho Branco Casal Garcia (Garrafa)', category:'Vinho', price:600, stockMinimo:5, active:true, status:'active'},
        {id:'p_vinho_caixa', name:'Vinho de Caixa Quinta da Gandarela 5L', category:'Vinho', price:850, stockMinimo:3, active:true, status:'active'}
      ];
    },

    todayStr: function() {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    },

    nowTime: function() {
      var d = new Date();
      return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    },

    fmtMT: function(v) {
      if (v === null || v === undefined || isNaN(v)) return '—';
      return Number(v).toLocaleString('pt-MZ', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' MT';
    },

    formatDateLong: function(dateStr) {
      if (!dateStr) return '—';
      var d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('pt-MZ', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    },

    formatDateTime: function(ts) {
      if (!ts) return '—';
      return new Date(ts).toLocaleString('pt-MZ');
    },

    diffMinutes: function(t1, t2) {
      var p1 = t1.split(':').map(Number);
      var p2 = t2.split(':').map(Number);
      return (p2[0] * 60 + p2[1]) - (p1[0] * 60 + p1[1]);
    },

    fmtHours: function(min) {
      if (min === null || min === undefined) return '—';
      var h = Math.floor(min / 60), m = min % 60;
      return h + 'h' + String(m).padStart(2, '0');
    },

    t: function(key) {
      var dict = window.TRANSLATIONS && window.TRANSLATIONS[this.currentLang] ? window.TRANSLATIONS[this.currentLang] : (window.TRANSLATIONS ? window.TRANSLATIONS.pt : {});
      return dict && dict[key] ? dict[key] : key;
    },

    changeLang: function(lang) {
      this.currentLang = lang;
      localStorage.setItem('bp_lang', lang);
      this.toast(this.t('dashboard') + ' atualizado.');
    },

    userRole: function() { return this.currentUser ? this.currentUser.role : ''; },
    userNome: function() { return this.currentUser ? this.currentUser.nome : ''; },
    isAdmin: function() { return this.currentUser && this.currentUser.role === 'admin'; },

    get menuItems() {
      var base = [
        { id: 'dashboard', label: 'Início' },
        { id: 'controlo', label: 'Controlo do Dia' },
        { id: 'produtos', label: 'Produtos' },
        { id: 'presenca', label: 'Presença' },
        { id: 'fecho', label: 'Fecho do Dia' },
      ];
      if (this.isAdmin()) {
        base.push(
          { id: 'funcionarios', label: 'Funcionários' },
          { id: 'notificacoes', label: 'Mensagens' },
          { id: 'relatorios', label: 'Relatórios' },
          { id: 'auditoria', label: 'Histórico' },
          { id: 'configuracoes', label: 'Definições' }
        );
      }
      return base;
    },

    menuLabel: function(id) { return this.t(id); },
    goTo: function(id) { this.view = id; },
    menuIcon: function(id) { return (window.ICONS && window.ICONS[id]) ? window.ICONS[id] : ''; },

    attendanceTime: function(empId) {
      var a = this.attendanceToday(empId);
      return a && a.entryTime ? a.entryTime : '—';
    },

    safeVal: function(v, fallback) {
      if (fallback === undefined) fallback = '—';
      return (v !== null && v !== undefined && v !== '') ? v : fallback;
    },

    getDb: function() {
      if (!this.db && typeof window.initFirebaseApp === 'function') {
        this.db = window.initFirebaseApp();
      }
      return this.db;
    },

        // PWA & Instalação Móvel
    canInstallApp: false,
    deferredInstallPrompt: null,
    isIOS: false,
    showIOSInstallTip: false,

    initPWA: function() {
      var self = this;
      var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone || document.referrer.includes('android-app://');
      
      // Deteta iOS
      var ua = window.navigator.userAgent.toLowerCase();
      this.isIOS = /iphone|ipad|ipod/.test(ua);

      if (!isStandalone) {
        window.addEventListener('beforeinstallprompt', function(e) {
          e.preventDefault();
          self.deferredInstallPrompt = e;
          self.canInstallApp = true;
        });

        if (this.isIOS && !isStandalone && !localStorage.getItem('bp_ios_tip_closed')) {
          this.showIOSInstallTip = true;
        }
      }
    },

    installPWA: function() {
      var self = this;
      if (this.deferredInstallPrompt) {
        this.deferredInstallPrompt.prompt();
        this.deferredInstallPrompt.userChoice.then(function(choiceResult) {
          if (choiceResult.outcome === 'accepted') {
            self.toast('Aplicação instalada com sucesso!');
            self.canInstallApp = false;
          }
          self.deferredInstallPrompt = null;
        });
      } else if (this.isIOS) {
        this.showIOSInstallTip = true;
      } else {
        this.toast('Abra as opções do navegador (⋮) e selecione "Instalar aplicação" ou "Adicionar ao ecrã principal".');
      }
    },

    init: function() {
      this.initPWA();
      this.selectedDate = this.todayStr();
      var theme = localStorage.getItem('bp_theme');
      if (theme) this.darkMode = theme === 'dark';
      var voice = localStorage.getItem('bp_voice');
      if (voice) this.voiceEnabled = voice === 'on';
      var gender = localStorage.getItem('bp_voice_gender');
      if (gender) this.voiceGender = gender;
      var accent = localStorage.getItem('bp_voice_accent');
      if (accent) this.voiceAccent = accent;
      var lang = localStorage.getItem('bp_lang');
      if (lang) this.currentLang = lang;

      this.products = this.defaultCatalog();
      this.getDb();

      // Pré-aquecimento de vozes Web Speech
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = function() {
          window.speechSynthesis.getVoices();
        };
      }

      // Restauração Híbrida de Sessão Local (0ms de carregamento inicial)
      var sess = localStorage.getItem('bp_saas_sess');
      if (sess) {
        try {
          var s = JSON.parse(sess);
          if (s && s.user && s.barId) {
            this.currentUser = s.user;
            this.currentBarId = s.barId;
            var localCache = localStorage.getItem('bp_cache_' + s.barId);
            if (localCache) {
              var c = JSON.parse(localCache);
              if (c) {
                this.employees = c.employees || [];
                this.products = (c.products && c.products.length > 0) ? c.products : this.defaultCatalog();
                this.daily = c.daily || {};
                this.attendance = c.attendance || [];
                this.notifications = c.notifications || [];
                this.auditLogs = c.auditLogs || [];
                if (c.categories && c.categories.length > 0) this.categories = c.categories;
                if (c.settings) this.settings = Object.assign(this.settings, c.settings);
              }
            }
            this.listenBar(s.barId);
          }
        } catch(e) {}
      }
    },

    listenBar: function(barId) {
      var db = this.getDb();
      if (!db || !barId) return;
      var self = this;
      db.collection('bars').doc(barId).onSnapshot(function(doc) {
        if (doc.exists) {
          var d = doc.data();
          if (d) {
            // Mescla segura para nunca apagar funcionários ou produtos locais
            if (d.employees && d.employees.length > 0) {
              self.employees = d.employees;
            }
            if (d.products && d.products.length > 0) {
              self.products = d.products;
            } else if (!self.products || self.products.length === 0) {
              self.products = self.defaultCatalog();
            }
            if (d.daily) {
              self.daily = Object.assign({}, self.daily, d.daily);
            }
            if (d.attendance && d.attendance.length > 0) {
              self.attendance = d.attendance;
            }
            if (d.notifications && d.notifications.length > 0) {
              self.notifications = d.notifications;
            }
            if (d.auditLogs && d.auditLogs.length > 0) {
              self.auditLogs = d.auditLogs;
            }
            if (d.categories && d.categories.length > 0) {
              self.categories = d.categories;
            }
            if (d.settings) {
              self.settings = Object.assign(self.settings, d.settings);
            }
            self.isCloudLoaded = true;
            localStorage.setItem('bp_cache_' + barId, JSON.stringify(sanitize(self.barSnapshotData())));
          }
        } else {
          self.isCloudLoaded = true;
          self.persistBar();
        }
      }, function(err) {
        console.warn('Sync aviso:', err);
      });
    },

    barSnapshotData: function() {
      return {
        barId: this.currentBarId,
        settings: this.settings,
        categories: this.categories,
        employees: this.employees,
        products: this.products,
        daily: this.daily,
        attendance: this.attendance,
        notifications: this.notifications,
        auditLogs: this.auditLogs,
        updatedAt: Date.now()
      };
    },

    persistBar: function() {
      if (!this.currentBarId) return;
      var barData = sanitize(this.barSnapshotData());
      localStorage.setItem('bp_cache_' + this.currentBarId, JSON.stringify(barData));
      var db = this.getDb();
      if (db) {
        db.collection('bars').doc(this.currentBarId).set(barData, { merge: true }).catch(function(e){
          console.warn('Persist aviso:', e);
        });
      }
    },

    logAudit: function(action, details) {
      var entry = {
        id: 'aud_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        userName: this.userNome() || 'Sistema',
        action: action,
        details: details,
        timestamp: Date.now()
      };
      this.auditLogs.unshift(entry);
      if (this.auditLogs.length > 100) this.auditLogs = this.auditLogs.slice(0, 100);
      this.persistBar();
    },

    speak: function(text) {
      if (!this.voiceEnabled || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        var voices = window.speechSynthesis.getVoices();
        var targetLang = (this.currentLang === 'pt') ? (this.voiceAccent || 'pt-PT') : (this.currentLang === 'en' ? 'en-US' : (this.currentLang === 'es' ? 'es-ES' : (this.currentLang === 'fr' ? 'fr-FR' : 'pt-PT')));
        u.lang = targetLang;

        var matchingVoices = voices.filter(function(v) {
          return v.lang && (v.lang.toLowerCase().replace('_', '-') === targetLang.toLowerCase() || v.lang.toLowerCase().startsWith(targetLang.slice(0, 2)));
        });
        if (matchingVoices.length === 0) matchingVoices = voices;

        if (this.voiceGender === 'masculina') {
          var maleVoice = matchingVoices.find(function(v) {
            var n = v.name.toLowerCase();
            return n.includes('male') || n.includes('masculin') || n.includes('duarte') || n.includes('david') || n.includes('cristiano') || n.includes('jorge') || n.includes('helder') || n.includes('ricardo') || n.includes('antonio') || n.includes('homem') || n.includes('guy');
          });
          if (maleVoice) {
            u.voice = maleVoice;
          } else if (matchingVoices.length > 1) {
            u.voice = matchingVoices[1];
          } else if (matchingVoices.length > 0) {
            u.voice = matchingVoices[0];
          }
          u.pitch = 0.72;
          u.rate = 0.95;
        } else {
          var femaleVoice = matchingVoices.find(function(v) {
            var n = v.name.toLowerCase();
            return n.includes('female') || n.includes('feminin') || n.includes('raquel') || n.includes('joana') || n.includes('catarina') || n.includes('maria') || n.includes('zira') || n.includes('helena') || n.includes('mulher') || n.includes('francisca');
          });
          if (femaleVoice) {
            u.voice = femaleVoice;
          } else if (matchingVoices.length > 0) {
            u.voice = matchingVoices[0];
          }
          u.pitch = 1.25;
          u.rate = 1.0;
        }
        window.speechSynthesis.speak(u);
      } catch(e) {}
    },

    toggleVoiceGender: function() {
      this.voiceGender = this.voiceGender === 'feminina' ? 'masculina' : 'feminina';
      localStorage.setItem('bp_voice_gender', this.voiceGender);
      this.speak(this.voiceGender === 'masculina' ? 'Voz masculina ativada.' : 'Voz feminina ativada.');
      this.toast(this.voiceGender === 'masculina' ? 'Voz Masculina ativada.' : 'Voz Feminina ativada.');
    },

    // Autenticação Unificada e Instantânea (Admin e Funcionários entram imediatamente)
    login: function() {
      var rawUn = (this.loginUsername || '').trim();
      var un = rawUn.toLowerCase();
      var pw = (this.loginSenha || '').trim();
      this.loginError = '';
      
      if (!un || !pw) {
        this.loginError = 'Por favor, indique o utilizador e a senha.';
        this.toast('Por favor, indique o utilizador e a senha.', 'error');
        return;
      }

      var self = this;
      var isLoggingIn = false;

      var proceedWithAccount = function(acc) {
        if (isLoggingIn) return;
        
        if (!acc.active) {
          self.loginError = 'Esta conta está temporariamente desativada.';
          self.toast('Esta conta está desativada.', 'error');
          return;
        }
        
        // Comparação de credenciais insensível a maiúsculas/minúsculas para códigos
        var matchSenha = (acc.senha && acc.senha === pw);
        var matchSenhaUpper = (acc.senha && acc.senha.toUpperCase() === pw.toUpperCase());
        var matchCode = (acc.accessCode && acc.accessCode.toUpperCase() === pw.toUpperCase());
        
        if (!matchSenha && !matchSenhaUpper && !matchCode) {
          self.loginError = 'Senha ou código incorreto.';
          self.toast('Senha ou código incorreto.', 'error');
          return;
        }

        // Auto-ativação instantânea se for o primeiro acesso de funcionário
        if (acc.role === 'employee' && !acc.activated) {
          acc.activated = true;
          acc.senha = acc.senha || acc.accessCode;
          var db = self.getDb();
          if (db) {
            db.collection('accounts').doc(un).update({ activated: true, senha: acc.senha }).catch(function(){});
          }
        }

        isLoggingIn = true;
        self.currentUser = sanitize(acc);
        self.currentBarId = acc.barId;
        localStorage.setItem('bp_saas_sess', JSON.stringify({ user: self.currentUser, barId: acc.barId }));
        localStorage.setItem('bp_acc_' + un, JSON.stringify(self.currentUser));
        self.isCloudLoaded = false;
        self.listenBar(acc.barId);
        self.view = 'dashboard';
        self.ensureDay(self.todayStr());
        self.toast('Olá ' + (acc.nome ? acc.nome.split(' ')[0] : un) + ', seja bem-vindo!');
      };

      // 1. Verificação Instantânea em Cache Local (0ms)
      var localAcc = localStorage.getItem('bp_acc_' + un);
      if (!localAcc) {
        var sess = localStorage.getItem('bp_saas_sess');
        if (sess) {
          try {
            var s = JSON.parse(sess);
            if (s && s.user && (s.user.username.toLowerCase() === un || (s.user.nome && s.user.nome.toLowerCase() === un))) {
              localAcc = JSON.stringify(s.user);
            }
          } catch(e) {}
        }
      }

      if (localAcc) {
        try {
          var parsed = JSON.parse(localAcc);
          proceedWithAccount(parsed);
          if (isLoggingIn) return;
        } catch(e) {}
      }

      // 2. Consulta Direta ao Firestore
      var db = this.getDb();
      if (!db) {
        if (!isLoggingIn) {
          this.loginError = 'Utilizador não encontrado.';
          this.toast('Utilizador não encontrado.', 'error');
        }
        return;
      }

      db.collection('accounts').doc(un).get().then(function(doc) {
        if (doc.exists) {
          var acc = doc.data();
          localStorage.setItem('bp_acc_' + un, JSON.stringify(sanitize(acc)));
          proceedWithAccount(acc);
        } else {
          db.collection('accounts').where('username', '==', un).get().then(function(snap) {
            if (!snap.empty) {
              var acc2 = snap.docs[0].data();
              localStorage.setItem('bp_acc_' + un, JSON.stringify(sanitize(acc2)));
              proceedWithAccount(acc2);
            } else {
              if (!isLoggingIn) {
                self.loginError = 'Utilizador não encontrado.';
                self.toast('Utilizador não encontrado.', 'error');
              }
            }
          }).catch(function() {
            if (!isLoggingIn) {
              self.loginError = 'Utilizador não encontrado.';
              self.toast('Utilizador não encontrado.', 'error');
            }
          });
        }
      }).catch(function(err) {
        console.warn('Login erro:', err);
        if (!isLoggingIn) {
          self.loginError = 'Erro ao entrar. Verifique as credenciais.';
          self.toast('Erro ao entrar. Verifique os dados.', 'error');
        }
      });
    },

    signupAdmin: function() {
      var nome = (this.suNome || '').trim();
      var un = (this.suUsername || '').trim().toLowerCase();
      var pw = (this.suSenha || '').trim();
      var barName = (this.suBarName || '').trim() || 'BAR PULMÃO';
      this.signupError = '';
      if (!nome || !un || !pw) { 
        this.signupError = 'Por favor, preencha todos os campos.'; 
        this.toast('Preencha todos os campos.', 'error');
        return; 
      }
      if (pw.length < 3) { 
        this.signupError = 'A senha deve ter pelo menos 3 caracteres.'; 
        this.toast('Senha muito curta.', 'error');
        return; 
      }

      var db = this.getDb();
      var self = this;
      var barId = 'bar_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      var accData = sanitize({
        username: un,
        nome: nome,
        senha: pw,
        role: 'admin',
        barId: barId,
        active: true,
        activated: true,
        createdAt: Date.now()
      });
      var initialAudit = sanitize([
        { id: 'aud_' + Date.now(), userName: nome, action: 'Registo Inicial', details: 'Administrador ' + nome + ' criou o bar ' + barName, timestamp: Date.now() }
      ]);
      var barData = sanitize({
        barId: barId,
        ownerUsername: un,
        settings: { barName: barName, tagline: 'Gestão simples. Controle total.', horaEntrada: '08:00', horaSaida: '17:00', lateWarningEnabled: true, stockMinimoPadrao: 10 },
        categories: self.categories,
        employees: [],
        products: self.defaultCatalog(),
        daily: {},
        attendance: [],
        notifications: [{ id: 'notif_1', title: 'Boas-vindas ao ' + barName, message: 'O seu sistema está pronto a utilizar.', createdAt: Date.now(), read: false }],
        auditLogs: initialAudit
      });

      self.currentUser = accData;
      self.currentBarId = barId;
      self.employees = [];
      self.products = self.defaultCatalog();
      self.daily = {};
      self.attendance = [];
      self.notifications = [{ id: 'notif_1', title: 'Boas-vindas ao ' + barName, message: 'O seu sistema está pronto a utilizar.', createdAt: Date.now(), read: false }];
      self.auditLogs = initialAudit;
      self.isCloudLoaded = true;
      localStorage.setItem('bp_saas_sess', JSON.stringify({ user: accData, barId: barId }));
      localStorage.setItem('bp_acc_' + un, JSON.stringify(accData));
      localStorage.setItem('bp_cache_' + barId, JSON.stringify(barData));
      self.suNome = ''; self.suUsername = ''; self.suSenha = '';
      self.showSignup = false;
      self.view = 'dashboard';
      self.ensureDay(self.todayStr());
      self.toast('Conta de Administrador criada com sucesso!');

      if (db) {
        var batch = db.batch();
        batch.set(db.collection('accounts').doc(un), accData);
        batch.set(db.collection('bars').doc(barId), barData);
        batch.commit().catch(function(err) {
          console.warn('Sync avisos:', err);
        });
      }
    },

    activateAccount: function() {
      var un = (this.acUsername || '').trim().toLowerCase();
      var code = (this.acCode || '').trim().toUpperCase();
      this.activateError = '';
      if (!un || !code) { 
        this.activateError = 'Preencha o seu utilizador e código de acesso.'; 
        this.toast('Preencha o utilizador e o código.', 'error');
        return; 
      }

      var db = this.getDb();
      var self = this;

      var proceedActivation = function(acc) {
        if (acc.role !== 'employee') {
          self.activateError = 'Esta conta é de Administrador. Entre com a sua senha.';
          self.toast('Esta conta é de Administrador.', 'error');
          return;
        }
        if (acc.accessCode !== code && acc.accessCode.toUpperCase() !== code && acc.senha !== code) {
          self.activateError = 'Código de primeiro acesso incorreto.';
          self.toast('Código de primeiro acesso incorreto.', 'error');
          return;
        }
        acc.activated = true;
        acc.senha = code;
        self.currentUser = sanitize(acc);
        self.currentBarId = acc.barId;
        self.isCloudLoaded = false;
        localStorage.setItem('bp_saas_sess', JSON.stringify({ user: self.currentUser, barId: acc.barId }));
        localStorage.setItem('bp_acc_' + un, JSON.stringify(self.currentUser));
        self.listenBar(acc.barId);
        self.acUsername = ''; self.acCode = '';
        self.showActivate = false;
        self.view = 'dashboard';
        self.ensureDay(self.todayStr());
        self.toast('Acesso confirmado com sucesso!');

        if (db) {
          db.collection('accounts').doc(un).update({ activated: true, senha: code }).catch(function(){});
        }
      };

      if (db) {
        db.collection('accounts').doc(un).get().then(function(doc) {
          if (doc.exists) {
            proceedActivation(doc.data());
          } else {
            self.activateError = 'Utilizador não encontrado.';
            self.toast('Utilizador não encontrado.', 'error');
          }
        }).catch(function() {
          var cached = localStorage.getItem('bp_acc_' + un);
          if (cached) {
            proceedActivation(JSON.parse(cached));
          } else {
            self.activateError = 'Erro ao confirmar código.';
            self.toast('Erro ao confirmar código.', 'error');
          }
        });
      } else {
        var cached = localStorage.getItem('bp_acc_' + un);
        if (cached) {
          proceedActivation(JSON.parse(cached));
        } else {
          self.activateError = 'Utilizador não encontrado.';
          self.toast('Utilizador não encontrado.', 'error');
        }
      }
    },

    logout: function() {
      this.currentUser = null;
      this.currentBarId = '';
      this.isCloudLoaded = false;
      localStorage.removeItem('bp_saas_sess');
      this.loginUsername = '';
      this.loginSenha = '';
      this.view = 'dashboard';
    },

    addUser: function() {
      if (!this.newUserNome.trim() || !this.newUserUsername.trim()) {
        this.toast('Por favor, indique o nome e o utilizador.', 'error');
        return;
      }
      var un = this.newUserUsername.trim().toLowerCase();
      var code = 'BP-' + Math.floor(1000 + Math.random() * 9000);
      var accData = sanitize({
        username: un,
        nome: this.newUserNome.trim(),
        telefone: this.newUserTelefone.trim(),
        role: 'employee',
        barId: this.currentBarId,
        accessCode: code,
        senha: code,
        active: true,
        activated: true,
        createdAt: Date.now()
      });

      this.employees.push({
        id: 'emp_' + un,
        nome: this.newUserNome.trim(),
        username: un,
        telefone: this.newUserTelefone.trim(),
        role: 'employee',
        employeeId: 'emp_' + un,
        accessCode: code,
        senha: code,
        active: true,
        activated: true
      });
      this.lastGeneratedCode = code;
      this.lastGeneratedUsername = un;
      this.logAudit('Funcionário registado', this.newUserNome.trim() + ' (@' + un + ')');
      this.newUserNome = ''; this.newUserUsername = ''; this.newUserTelefone = '';
      this.persistBar();
      this.toast('Funcionário registado com sucesso! Código: ' + code);

      localStorage.setItem('bp_acc_' + un, JSON.stringify(accData));
      var db = this.getDb();
      if (db) {
        db.collection('accounts').doc(un).set(accData).catch(function(err){
          console.warn('Sync aviso:', err);
        });
      }
    },

    deleteUser: function(u) {
      var self = this;
      this.confirm('Deseja remover o funcionário ' + u.nome + '?', function() {
        self.employees = self.employees.filter(function(x) { return x.username !== u.username; });
        self.logAudit('Funcionário removido', u.nome + ' (@' + u.username + ')');
        self.persistBar();
        var db = self.getDb();
        if (db && u.username) {
          db.collection('accounts').doc(u.username.toLowerCase()).delete().catch(function(){});
        }
        self.toast('Funcionário removido com sucesso.');
      });
    },

    editUser: function(u) {
      this.editingUser = u;
      this.editUserNome = u.nome;
      this.editUserUsername = u.username || '';
      this.editUserCode = u.accessCode || u.senha || '';
      this.editUserPhone = u.telefone || '';
    },

    saveUserEdit: function() {
      if (!this.editUserNome.trim()) { this.toast('Indique o nome.', 'error'); return; }
      this.editingUser.nome = this.editUserNome.trim();
      this.editingUser.telefone = this.editUserPhone.trim();
      if (this.editUserCode.trim()) {
        this.editingUser.accessCode = this.editUserCode.trim().toUpperCase();
        this.editingUser.senha = this.editUserCode.trim().toUpperCase();
        var db = this.getDb();
        if (db && this.editingUser.username) {
          db.collection('accounts').doc(this.editingUser.username.toLowerCase()).update({
            accessCode: this.editUserCode.trim().toUpperCase(),
            senha: this.editUserCode.trim().toUpperCase()
          }).catch(function(){});
        }
      }
      this.logAudit('Dados de funcionário alterados', this.editingUser.nome);
      this.persistBar();
      this.editingUser = null;
      this.toast('Dados atualizados com sucesso.');
    },

    shareUserCredentials: function(u, channel) {
      var text = 'Olá ' + u.nome + ', segue o seu acesso ao ' + this.settings.barName + ':\n\n👤 Utilizador: ' + u.username + '\n🔑 Código de Acesso: ' + (u.accessCode || u.senha || '—') + '\n\nAceda em ' + window.location.href.split('#')[0].split('?')[0];
      var phoneDigits = (u.telefone || '').replace(/\D/g, '');
      if (channel === 'whatsapp') {
        window.open('https://wa.me/' + phoneDigits + '?text=' + encodeURIComponent(text), '_blank');
      } else if (channel === 'copy') {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text);
          this.toast('Acesso copiado com sucesso!');
        }
      }
    },

    toggleUserActive: function(u) {
      var self = this;
      this.confirm((u.active ? 'Desativar' : 'Ativar') + ' o acesso de ' + u.nome + '?', function() {
        u.active = !u.active;
        self.logAudit(u.active ? 'Acesso ativado' : 'Acesso desativado', u.nome);
        self.persistBar();
        var db = self.getDb();
        if (db && u.username) {
          db.collection('accounts').doc(u.username.toLowerCase()).update({ active: u.active }).catch(function(){});
        }
      });
    },

    addCustomCategory: function() {
      var name = this.newCategoryInput.trim();
      if (!name) {
        this.toast('Por favor, digite o nome da nova categoria.', 'error');
        return;
      }
      if (!this.categories.includes(name)) {
        this.categories.push(name);
        this.persistBar();
      }
      this.newProdCategory = name;
      this.newCategoryInput = '';
      this.showNewCategoryModal = false;
      this.toast('Categoria "' + name + '" adicionada com sucesso!');
    },

    activeProducts: function() { return this.products.filter(function(p) { return p.active && p.status === 'active'; }); },
    pendingProducts: function() { return this.products.filter(function(p) { return p.active && p.status === 'pending'; }); },

    addProduct: function() {
      if (!this.newProdName.trim()) { this.toast('Indique o nome do produto.', 'error'); return; }
      var adminPrice = this.isAdmin() && this.newProdPrice !== '' ? parseFloat(this.newProdPrice) : null;
      var hasPrice = adminPrice !== null && !isNaN(adminPrice) && adminPrice >= 0;
      var p = {
        id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        name: this.newProdName.trim(),
        category: this.newProdCategory,
        price: hasPrice ? adminPrice : null,
        stockMinimo: (this.isAdmin() && this.newProdStockMin !== '') ? (parseInt(this.newProdStockMin) || 10) : (Number(this.settings.stockMinimoPadrao) || 10),
        active: true,
        status: hasPrice ? 'active' : 'pending',
        createdBy: this.currentUser ? this.currentUser.nome : '',
        createdAt: Date.now()
      };
      this.products.push(p);
      if (this.newProdQtyInicial && Number(this.newProdQtyInicial) > 0) {
        this.ensureDay(this.todayStr());
        this.daily[this.todayStr()].records[p.id] = { stockInicial: Number(this.newProdQtyInicial), entradas: [], remanescente: null, rounds: [] };
      }
      this.logAudit('Produto registado', p.name + ' (' + (hasPrice ? (p.price + ' MT') : 'Sem preço') + ')');
      this.newProdName = ''; this.newProdQtyInicial = ''; this.newProdPrice = ''; this.newProdStockMin = '';
      this.persistBar();
      this.toast('Produto adicionado com sucesso.');
    },

    deactivateProduct: function(p) {
      var self = this;
      this.confirm('Remover o produto "' + p.name + '"?', function() {
        p.active = false;
        self.logAudit('Produto removido', p.name);
        self.persistBar();
        self.toast('Produto removido.');
      });
    },

    // Edição Completa de Produtos (Cartão Sobreposto Pré-preenchido)
    configureProduct: function(p) {
      this.editingProduct = p;
      this.editProdName = p.name || '';
      this.editProdCategory = p.category || 'Cerveja';
      this.editPrice = (p.price !== null && p.price !== undefined) ? p.price : '';
      this.editStockMin = p.stockMinimo || 10;
    },

    saveProductConfig: function() {
      if (!this.editProdName.trim()) {
        this.toast('Por favor, indique o nome do produto.', 'error');
        return;
      }
      var price = parseFloat(this.editPrice);
      var min = parseInt(this.editStockMin);
      if (isNaN(price) || price < 0) { this.toast('Por favor, indique um preço válido.', 'error'); return; }
      
      this.editingProduct.name = this.editProdName.trim();
      this.editingProduct.category = this.editProdCategory;
      this.editingProduct.price = price;
      this.editingProduct.stockMinimo = isNaN(min) ? 10 : min;
      this.editingProduct.status = 'active';
      this.logAudit('Produto alterado', this.editingProduct.name + ' (' + price + ' MT)');
      this.persistBar();
      this.toast('Produto atualizado com sucesso.');
      this.editingProduct = null;
    },

    ensureDay: function(date) {
      if (!this.daily[date]) this.daily[date] = { status: 'open', openedAt: Date.now(), closedAt: null, closedBy: null, records: {} };
      var self = this;
      this.activeProducts().forEach(function(p) {
        if (!self.daily[date].records[p.id]) {
          self.daily[date].records[p.id] = { stockInicial: self.prevRemanescente(p.id, date), entradas: [], remanescente: null, rounds: [] };
        }
      });
    },

    prevRemanescente: function(productId, date) {
      var self = this;
      var dates = Object.keys(this.daily).filter(function(d) { return d < date; }).sort().reverse();
      for (var i = 0; i < dates.length; i++) {
        var dKey = dates[i];
        if (self.daily[dKey] && self.daily[dKey].records && self.daily[dKey].records[productId]) {
          var rec = self.daily[dKey].records[productId];
          if (rec.remanescente !== null && rec.remanescente !== undefined && rec.remanescente !== '') {
            return Number(rec.remanescente) || 0;
          }
          // Se não preencheu remanescente, transita o stock disponível que sobrou do dia anterior
          var disp = (Number(rec.stockInicial) || 0) + (rec.entradas ? rec.entradas.reduce(function(s, e) { return s + (Number(e.qty) || 0); }, 0) : 0);
          if (disp > 0) return disp;
        }
      }
      return 0;
    },

    dayRecord: function(date) { this.ensureDay(date); return this.daily[date]; },
    recordFor: function(productId, date) { this.ensureDay(date); return this.daily[date].records[productId] || { stockInicial: 0, entradas: [], remanescente: null, rounds: [] }; },
    entradaTotal: function(rec) {
      if (!rec || !rec.entradas) return 0;
      return rec.entradas.reduce(function(s, e) { return s + (Number(e.qty) || 0); }, 0);
    },
    disponivel: function(rec) { return (Number(rec.stockInicial) || 0) + this.entradaTotal(rec); },
    saida: function(rec) { return (rec.remanescente === null || rec.remanescente === undefined) ? null : this.disponivel(rec) - rec.remanescente; },
    totalVendido: function(rec, product) { var s = this.saida(rec); return (s === null || !product.price) ? null : s * product.price; },

    startEditStockIni: function(productId) {
      var rec = this.recordFor(productId, this.selectedDate);
      this.stockIniInputs[productId] = rec.stockInicial !== undefined ? rec.stockInicial : 0;
      this.editingStockIni[productId] = true;
    },

    saveStockIni: function(productId) {
      var rec = this.recordFor(productId, this.selectedDate);
      var val = parseFloat(this.stockIniInputs[productId]);
      if (isNaN(val) || val < 0) { this.toast('Quantidade inicial inválida.', 'error'); return; }
      rec.stockInicial = val;
      this.editingStockIni[productId] = false;
      var p = this.products.find(function(x) { return x.id === productId; });
      this.logAudit('Stock inicial editado', (p ? p.name : productId) + ' -> ' + val);
      this.persistBar();
      this.toast('Stock inicial atualizado.');
    },

    startEditEntrada: function(productId) {
      var rec = this.recordFor(productId, this.selectedDate);
      this.entradaEditInputs[productId] = this.entradaTotal(rec);
      this.editingEntrada[productId] = true;
    },

    saveEditEntrada: function(productId) {
      var rec = this.recordFor(productId, this.selectedDate);
      var val = parseFloat(this.entradaEditInputs[productId]);
      if (isNaN(val) || val < 0) { this.toast('Quantidade de entrada inválida.', 'error'); return; }
      rec.entradas = [{ qty: val, ts: Date.now(), by: this.currentUser ? this.currentUser.nome : '' }];
      this.editingEntrada[productId] = false;
      var p = this.products.find(function(x) { return x.id === productId; });
      this.logAudit('Entrada editada', (p ? p.name : productId) + ': ' + val);
      this.persistBar();
      this.toast('Entrada atualizada com sucesso.');
    },

    addEntrada: function(productId) {
      var date = this.selectedDate;
      var qty = parseFloat(this.entradaInputs[productId]);
      if (!qty || qty <= 0) { this.toast('Indique uma quantidade válida.', 'error'); return; }
      var rec = this.recordFor(productId, date);
      rec.entradas.push({ qty: qty, ts: Date.now(), by: this.currentUser ? this.currentUser.nome : '' });
      var p = this.products.find(function(x) { return x.id === productId; });
      this.logAudit('Entrada de produto', (p ? p.name : productId) + ' +' + qty + ' unidades');
      this.entradaInputs[productId] = '';
      this.persistBar();
      this.toast('Entrada registada com sucesso.');
    },

    startEditRem: function(productId) {
      var rec = this.recordFor(productId, this.selectedDate);
      this.remInputs[productId] = rec.remanescente !== null && rec.remanescente !== undefined ? rec.remanescente : '';
      this.editingRem[productId] = true;
    },

    cancelEditRem: function(productId) {
      delete this.remInputs[productId];
      this.editingRem[productId] = false;
    },

    saveRemanescente: function(productId) {
      var date = this.selectedDate;
      var rec = this.recordFor(productId, date);
      var raw = this.remInputs[productId];
      var val = parseFloat(raw);
      if (raw === undefined || raw === '' || isNaN(val) || val < 0) { this.toast('Por favor, indique um valor válido.', 'error'); return; }
      var disp = this.disponivel(rec);
      if (val > disp) { this.toast('O valor que sobrou não pode ser maior do que o disponível.', 'error'); return; }
      rec.remanescente = val;
      var p = this.products.find(function(x) { return x.id === productId; });
      this.logAudit('Remanescente registado', (p ? p.name : productId) + ': ' + val);
      delete this.remInputs[productId];
      this.editingRem[productId] = false;
      this.persistBar();
      this.toast('Registo guardado com sucesso.');
    },

    aplicarRemanescenteComoInicial: function(date) {
      var self = this;
      this.confirm('Deseja transferir o que sobrou (remanescente) para o Stock Inicial e limpar o remanescente atual para iniciar a nova contagem?', function() {
        var day = self.dayRecord(date);
        var alterados = 0;
        self.activeProducts().forEach(function(p) {
          var rec = day.records[p.id];
          if (rec && rec.remanescente !== null && rec.remanescente !== undefined) {
            rec.stockInicial = rec.remanescente;
            rec.remanescente = null;
            rec.entradas = [];
            delete self.remInputs[p.id];
            delete self.entradaInputs[p.id];
            self.editingRem[p.id] = false;
            self.editingStockIni[p.id] = false;
            alterados++;
          }
        });
        self.logAudit('Remanescente transferido', 'Stock inicial atualizado para ' + alterados + ' produtos');
        self.persistBar();
        self.toast('Valores transferidos para o Stock Inicial com sucesso!');
      });
    },

    closeMyList: function() {
      var date = this.selectedDate;
      var day = this.dayRecord(date);
      var any = false;
      var self = this;
      this.activeProducts().forEach(function(p) {
        var rec = day.records[p.id];
        if (rec && rec.remanescente !== null && rec.remanescente !== undefined) {
          any = true;
          var s = self.saida(rec);
          if (!rec.rounds) rec.rounds = [];
          rec.rounds.push({
            stockInicial: rec.stockInicial,
            entradaTotal: self.entradaTotal(rec),
            remanescente: rec.remanescente,
            saida: s,
            total: p.price ? s * p.price : 0,
            closedBy: self.currentUser.nome,
            closedAt: Date.now()
          });
        }
      });
      if (!any) { this.toast('Indique o que sobrou antes de fechar o turno.', 'error'); return; }
      this.logAudit('Turno concluído', self.userNome() + ' fechou o seu turno');
      this.persistBar();
      this.toast('Turno concluído com sucesso. Os totais de vendas foram mantidos.');
    },

    zerarPlanilha: function(date) {
      var self = this;
      this.confirm('Deseja limpar todos os registos do dia de hoje e recomeçar do zero?', function() {
        var day = self.dayRecord(date);
        self.activeProducts().forEach(function(p) {
          day.records[p.id] = { stockInicial: 0, entradas: [], remanescente: null, rounds: [] };
          delete self.remInputs[p.id];
          delete self.entradaInputs[p.id];
          delete self.entradaEditInputs[p.id];
          self.editingRem[p.id] = false;
          self.editingStockIni[p.id] = false;
          self.editingEntrada[p.id] = false;
        });
        self.logAudit('Tabela reiniciada', 'Dia ' + date + ' zerado');
        self.persistBar();
        self.toast('Tabela de hoje reiniciada.');
      });
    },

    dayTotals: function(date) {
      var day = this.dayRecord(date);
      var totalUnidades = 0, totalVendas = 0;
      var self = this;
      this.activeProducts().forEach(function(p) {
        var rec = day.records[p.id];
        if (rec) {
          (rec.rounds || []).forEach(function(r) { totalUnidades += r.saida; totalVendas += r.total; });
          var s = self.saida(rec);
          if (s !== null) { totalUnidades += s; totalVendas += (p.price ? s * p.price : 0); }
        }
      });
      return { totalUnidades: totalUnidades, totalVendas: totalVendas };
    },

    closeDay: function(date) {
      var self = this;
      this.confirm('Confirmar o encerramento do dia?', function() {
        var day = self.dayRecord(date);
        day.status = 'closed';
        day.closedAt = Date.now();
        day.closedBy = self.currentUser ? self.currentUser.nome : '';
        self.logAudit('Encerramento do dia', 'Dia ' + date + ' fechado');
        self.persistBar();
        self.toast('Dia encerrado com sucesso.');
      });
    },

    reopenDay: function(date) {
      var self = this;
      this.confirm('Deseja reabrir este dia?', function() {
        var day = self.dayRecord(date);
        day.status = 'open';
        self.logAudit('Reabertura de dia', 'Dia ' + date + ' reaberto');
        self.persistBar();
        self.toast('Dia reaberto.');
      });
    },

    triggerDailyPDFDownload: function(date) {
      window.downloadDailyPDF(
        date,
        this.settings.barName,
        this.userNome(),
        this.activeProducts(),
        this.recordFor.bind(this),
        this.entradaTotal.bind(this),
        this.disponivel.bind(this),
        this.saida.bind(this),
        this.totalVendido.bind(this),
        this.dayTotals.bind(this),
        this.fmtMT.bind(this)
      );
      this.logAudit('Relatório transferido', 'PDF do dia ' + date);
      this.toast('A descarregar o relatório em PDF...');
    },

    triggerReportPDFDownload: function() {
      var rows = this.salesReportRows();
      var totV = rows.reduce(function(s, r) { return s + (r.total || 0); }, 0);
      var totU = rows.reduce(function(s, r) { return s + (r.saida || 0); }, 0);
      var rangeStr = this.reportRange === 'custom' ? (this.reportStart + ' a ' + this.reportEnd) : this.reportRange;
      window.downloadReportPDF(this.settings.barName, this.userNome(), rangeStr, rows, totV, totU, this.fmtMT.bind(this));
      this.logAudit('Relatório transferido', 'PDF consolidado (' + rangeStr + ')');
      this.toast('A descarregar o relatório em PDF...');
    },

    exportDailyExcel: function(date) {
      var rows = [['RELATÓRIO DE CONTROLO DO DIA — ' + this.settings.barName], ['Data', date, 'Responsável', this.userNome()], [],
        ['Produto', 'Preço', 'Inicial', 'Entrada', 'Disponível', 'Sobrou', 'Vendas', 'Total']];
      var self = this;
      this.activeProducts().forEach(function(p) {
        var rec = self.recordFor(p.id, date);
        rows.push([p.name, p.price || '', rec.stockInicial, self.entradaTotal(rec), self.disponivel(rec), self.safeVal(rec.remanescente, ''), self.safeVal(self.saida(rec), ''), self.safeVal(self.totalVendido(rec, p), '')]);
      });
      var t = this.dayTotals(date);
      rows.push([]); rows.push(['Total de bebidas vendidas', t.totalUnidades]); rows.push(['Total arrecadado', t.totalVendas]);
      var ws = XLSX.utils.aoa_to_sheet(rows);
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Controlo');
      XLSX.writeFile(wb, 'Controlo_Diario_' + date + '.xlsx');
      this.logAudit('Relatório transferido', 'Excel do dia ' + date);
      this.toast('Ficheiro Excel descarregado.');
    },

    exportReportExcel: function() {
      var rows = [['RELATÓRIO DE VENDAS — ' + this.settings.barName], [], ['Data', 'Produto', 'Vendidos', 'Preço', 'Total']];
      this.salesReportRows().forEach(function(r) { rows.push([r.date, r.product, r.saida, r.price, r.total]); });
      var ws = XLSX.utils.aoa_to_sheet(rows);
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Relatorio');
      XLSX.writeFile(wb, 'Relatorio_Vendas.xlsx');
      this.logAudit('Relatório transferido', 'Excel consolidado');
      this.toast('Ficheiro Excel descarregado.');
    },

    employeesList: function() { return this.employees || []; },
    totalFuncionariosCount: function() { return this.employeesList().length; },
    attendanceToday: function(empId) { return this.attendance.find(function(a) { return a.employeeId === empId && a.date === this.todayStr() && !a.exitTime; }.bind(this)); },
    presentesCount: function() {
      var self = this;
      return this.employeesList().filter(function(e) { return self.attendanceToday(e.username); }).length;
    },
    marcarEntrada: function() {
      var emp = this.currentUser; var date = this.todayStr();
      if (this.attendance.find(function(a) { return a.employeeId === emp.username && a.date === date && !a.exitTime; })) {
        this.toast('A sua entrada já se encontra registada.', 'error'); return;
      }
      var time = this.nowTime();
      this.attendance.push({ id: 'att_' + Date.now(), employeeId: emp.username, employeeName: emp.nome, date: date, entryTime: time, exitTime: null, workedMinutes: null });
      this.logAudit('Presença', emp.nome + ' marcou entrada às ' + time);
      this.persistBar();
      this.toast('Entrada registada às ' + time + '. Bom trabalho!');
    },
    marcarSaida: function() {
      var emp = this.currentUser; var date = this.todayStr();
      var rec = this.attendance.find(function(a) { return a.employeeId === emp.username && a.date === date && !a.exitTime; });
      if (!rec) { this.toast('Não tem nenhuma entrada em aberto hoje.', 'error'); return; }
      var time = this.nowTime();
      rec.exitTime = time;
      rec.workedMinutes = this.diffMinutes(rec.entryTime, time);
      this.logAudit('Presença', emp.nome + ' marcou saída às ' + time);
      this.persistBar();
      this.toast('Saída registada às ' + time + '. Até amanhã!');
    },

    stockTotalHoje: function() {
      var self = this;
      return this.activeProducts().reduce(function(s, p) { return s + self.disponivel(self.recordFor(p.id, self.todayStr())); }, 0);
    },
    stockBaixoCount: function() {
      var self = this;
      return this.activeProducts().filter(function(p) { var d = self.disponivel(self.recordFor(p.id, self.todayStr())); return d > 0 && d <= p.stockMinimo; }).length;
    },
    esgotadosCount: function() {
      var self = this;
      return this.activeProducts().filter(function(p) { return self.disponivel(self.recordFor(p.id, self.todayStr())) <= 0; }).length;
    },
    unreadCount: function() { return this.notifications.filter(function(n) { return !n.read; }).length; },
    markRead: function(n) { n.read = true; this.persistBar(); },
    markAllRead: function() { this.notifications.forEach(function(n) { n.read = true; }); this.persistBar(); },
    reportDates: function() {
      var today = this.todayStr();
      if (this.reportRange === 'today') return [today];
      if (this.reportRange === 'yesterday') { var d = new Date(today + 'T00:00:00'); d.setDate(d.getDate() - 1); return [this.toDateStr(d)]; }
      if (this.reportRange === 'last7') { var arr = []; for (var i = 6; i >= 0; i--) { var d2 = new Date(today + 'T00:00:00'); d2.setDate(d2.getDate() - i); arr.push(this.toDateStr(d2)); } return arr; }
      if (this.reportRange === 'month') { var parts = today.split('-'); return Object.keys(this.daily).filter(function(d) { return d.startsWith(parts[0] + '-' + parts[1]); }).sort(); }
      return [today];
    },
    toDateStr: function(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
    salesReportRows: function() {
      var rows = [];
      var self = this;
      this.reportDates().forEach(function(date) {
        if (!self.daily[date]) return;
        self.activeProducts().forEach(function(p) {
          var rec = self.daily[date].records[p.id];
          if (rec && rec.remanescente !== null && rec.remanescente !== undefined) {
            var s = self.saida(rec);
            rows.push({ date: date, product: p.name, saida: s, price: p.price, total: p.price ? s * p.price : 0 });
          }
        });
      });
      return rows;
    },
    attendanceReportRows: function() {
      var dates = this.reportDates();
      return this.attendance.filter(function(a) { return dates.includes(a.date); });
    },
    toggleTheme: function() { this.darkMode = !this.darkMode; localStorage.setItem('bp_theme', this.darkMode ? 'dark' : 'light'); },
    toast: function(msg, type) {
      if (type === undefined) type = 'success';
      var t = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), msg: msg, type: type };
      this.toasts.push(t);
      var self = this;
      setTimeout(function() { self.toasts = self.toasts.filter(function(x) { return x.id !== t.id; }); }, 3800);
      this.speak(msg);
    },
    confirm: function(message, onConfirm) { this.confirmDialog = { show: true, message: message, onConfirm: onConfirm }; },
    doConfirm: function() { if (this.confirmDialog.onConfirm) this.confirmDialog.onConfirm(); this.confirmDialog.show = false; },
    openProfile: function() {
      this.profNome = this.currentUser ? this.currentUser.nome : '';
      this.profTelefone = (this.currentUser && this.currentUser.telefone) ? this.currentUser.telefone : '';
      this.profUsername = this.currentUser ? this.currentUser.username : '';
      this.profSenha = '';
      this.showProfile = true;
    },
    saveProfile: function() {
      if (!this.profNome.trim()) { this.toast('Por favor, indique o seu nome.', 'error'); return; }
      var self = this;
      this.currentUser.nome = this.profNome.trim();
      this.currentUser.telefone = this.profTelefone.trim();
      var newPass = this.profSenha.trim();
      if (newPass) {
        if (newPass.length < 3) {
          this.toast('A nova senha deve ter pelo menos 3 caracteres.', 'error');
          return;
        }
        this.currentUser.senha = newPass;
      }
      if (this.currentUser.role === 'employee') {
        for (var i = 0; i < this.employees.length; i++) {
          if (this.employees[i].username.toLowerCase() === this.currentUser.username.toLowerCase()) {
            this.employees[i].nome = this.currentUser.nome;
            this.employees[i].telefone = this.currentUser.telefone;
            if (newPass) this.employees[i].senha = newPass;
          }
        }
      }
      this.persistBar();
      var un = this.currentUser.username.toLowerCase();
      localStorage.setItem('bp_saas_sess', JSON.stringify({ user: this.currentUser, barId: this.currentBarId }));
      localStorage.setItem('bp_acc_' + un, JSON.stringify(this.currentUser));
      var db = this.getDb();
      if (db && this.currentUser.username) {
        var up = { nome: this.currentUser.nome, telefone: this.currentUser.telefone };
        if (newPass) up.senha = newPass;
        db.collection('accounts').doc(un).update(sanitize(up)).catch(function(){});
      }
      this.logAudit('Perfil atualizado', this.currentUser.nome + (newPass ? ' (alterou a senha)' : ''));
      this.showProfile = false;
      this.profSenha = '';
      this.toast('Perfil atualizado com sucesso.');
    },

    forceSystemUpdate: function() {
      this.toast('A atualizar o sistema...');
      if ('caches' in window) {
        caches.keys().then(function(names) {
          names.forEach(function(name) {
            caches.delete(name);
          });
        });
      }
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function(registrations) {
          registrations.forEach(function(reg) {
            reg.update();
          });
        });
      }
      setTimeout(function() {
        var cleanUrl = window.location.href.split('?')[0];
        window.location.href = cleanUrl + '?v=' + Date.now();
      }, 400);
    }
  };
}
