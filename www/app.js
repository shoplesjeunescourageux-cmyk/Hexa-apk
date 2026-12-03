var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
window.__main = function() {
  window.__ok = 1;
  const APP_VERSION = 2;
  const SUPABASE_URL = "https://suykgfwijmmiezxcggqo.supabase.co", SUPABASE_KEY = "sb_publishable_E82U1Tz2aTKL_ajaNxfXgA_h54LUux7";
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s != null ? s : "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  window.onerror = (m) => {
    const d = document.createElement("div");
    d.className = "errbar";
    d.textContent = "Erreur : " + m;
    document.body.appendChild(d);
  };
  window.onunhandledrejection = (e) => window.onerror(String(e.reason && e.reason.message || e.reason));
  if (typeof supabase === "undefined") {
    window.onerror("la biblioth\xE8que Supabase ne s'est pas charg\xE9e");
    $("#boot").hidden = true;
    return;
  }
  const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  let PROF = {}, FT = "amis", LINK = "", ONLINE = /* @__PURE__ */ new Set(), LAST = {}, READ = {};
  try {
    READ = JSON.parse(localStorage.getItem("hx_read") || "{}");
  } catch (e) {
  }
  let me = null, P = {}, st = {}, FR = [], FP = [], peer = null, img = null, aud = null, rec = null, drec = null, sign = false, geo = null, mine = /* @__PURE__ */ new Set(), nb = { bd: 0, bf: 0 };
  setTimeout(() => {
    if ($("#app").hidden && $("#auth").hidden) {
      $("#boot").hidden = true;
      $("#auth").hidden = false;
    }
  }, 3e3);
  const LANGS = ["fr", "en", "es", "pt", "ar", "sw"], DICT = {}, INV = { fr: "Salut ! Rejoins-moi sur Hexa, le r\xE9seau social qui connecte le monde entier \u{1F30D} T\xE9l\xE9charge l'application ici : ", en: "Hi! Join me on Hexa, the social network that connects the whole world \u{1F30D} Download the app here: ", es: "\xA1Hola! \xDAnete a m\xED en Hexa, la red social que conecta al mundo entero \u{1F30D} Descarga la app aqu\xED: ", pt: "Oi! Junte-se a mim no Hexa, a rede social que conecta o mundo inteiro \u{1F30D} Baixe o app aqui: ", ar: "\u0645\u0631\u062D\u0628\u064B\u0627! \u0627\u0646\u0636\u0645 \u0625\u0644\u064A\u0651 \u0639\u0644\u0649 Hexa\u060C \u0627\u0644\u0634\u0628\u0643\u0629 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A\u0629 \u0627\u0644\u062A\u064A \u062A\u0631\u0628\u0637 \u0627\u0644\u0639\u0627\u0644\u0645 \u0628\u0623\u0633\u0631\u0647 \u{1F30D} \u062D\u0645\u0651\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u0646 \u0647\u0646\u0627: ", sw: "Habari! Jiunge nami kwenye Hexa, mtandao wa kijamii unaounganisha dunia nzima \u{1F30D} Pakua programu hapa: " };
  [["\ud83e\udd1d Suggestions d'amis", "\ud83e\udd1d Friend suggestions", "\ud83e\udd1d Sugerencias de amigos", "\ud83e\udd1d Sugest\u00f5es de amigos", "\ud83e\udd1d \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0627\u0644\u0623\u0635\u062f\u0642\u0627\u0621", "\ud83e\udd1d Mapendekezo ya marafiki"],["Suggestions", "Suggestions", "Sugerencias", "Sugest\u00f5es", "\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a", "Mapendekezo"],["\ud83d\udc41 Profil", "\ud83d\udc41 Profile", "\ud83d\udc41 Perfil", "\ud83d\udc41 Perfil", "\ud83d\udc41 \u0627\u0644\u0645\u0644\u0641", "\ud83d\udc41 Wasifu"],["\ud83d\udccd M\u00eame ville", "\ud83d\udccd Same city", "\ud83d\udccd Misma ciudad", "\ud83d\udccd Mesma cidade", "\ud83d\udccd \u0646\u0641\u0633 \u0627\u0644\u0645\u062f\u064a\u0646\u0629", "\ud83d\udccd Mji mmoja"],["\ud83d\udccd M\u00eame province", "\ud83d\udccd Same province", "\ud83d\udccd Misma provincia", "\ud83d\udccd Mesma prov\u00edncia", "\ud83d\udccd \u0646\u0641\u0633 \u0627\u0644\u0645\u0642\u0627\u0637\u0639\u0629", "\ud83d\udccd Mkoa mmoja"],["\ud83d\udccd M\u00eame pays", "\ud83d\udccd Same country", "\ud83d\udccd Mismo pa\u00eds", "\ud83d\udccd Mesmo pa\u00eds", "\ud83d\udccd \u0646\u0641\u0633 \u0627\u0644\u0628\u0644\u062f", "\ud83d\udccd Nchi moja"],["Voir plus", "See more", "Ver m\u00e1s", "Ver mais", "\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064a\u062f", "Ona zaidi"],["Aucune suggestion pour le moment.", "No suggestions for now.", "Sin sugerencias por ahora.", "Sem sugest\u00f5es por enquanto.", "\u0644\u0627 \u062a\u0648\u062c\u062f \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u062d\u0627\u0644\u064a\u0627\u064b.", "Hakuna mapendekezo kwa sasa."],["\ud83d\udcda Historique", "\ud83d\udcda History", "\ud83d\udcda Historial", "\ud83d\udcda Hist\u00f3rico", "\ud83d\udcda \u0627\u0644\u0633\u062c\u0644", "\ud83d\udcda Historia"],["Publications", "Posts", "Publicaciones", "Publica\u00e7\u00f5es", "\u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0627\u062a", "Machapisho"],["Photos", "Photos", "Fotos", "Fotos", "\u0627\u0644\u0635\u0648\u0631", "Picha"],["Aucune publication.", "No posts.", "Sin publicaciones.", "Nenhuma publica\u00e7\u00e3o.", "\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0646\u0634\u0648\u0631\u0627\u062a.", "Hakuna machapisho."],["Aucune photo.", "No photos.", "Sin fotos.", "Nenhuma foto.", "\u0644\u0627 \u062a\u0648\u062c\u062f \u0635\u0648\u0631.", "Hakuna picha."],["Aucune vid\u00e9o.", "No videos.", "Sin v\u00eddeos.", "Nenhum v\u00eddeo.", "\u0644\u0627 \u062a\u0648\u062c\u062f \u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a.", "Hakuna video."], ["Application d\u00e9velopp\u00e9e par les Jeunes Courageux HkIL", "Application developed by Les Jeunes Courageux HkIL", "Aplicaci\u00f3n desarrollada por Les Jeunes Courageux HkIL", "Aplicativo desenvolvido por Les Jeunes Courageux HkIL", "\u062a\u0637\u0628\u064a\u0642 \u0645\u0646 \u062a\u0637\u0648\u064a\u0631 Les Jeunes Courageux HkIL", "Programu iliyotengenezwa na Les Jeunes Courageux HkIL"],["Version", "Version", "Versi\u00f3n", "Vers\u00e3o", "\u0627\u0644\u0625\u0635\u062f\u0627\u0631", "Toleo"],["\ud83d\udcf1 Comptes sur ce t\u00e9l\u00e9phone", "\ud83d\udcf1 Accounts on this phone", "\ud83d\udcf1 Cuentas en este tel\u00e9fono", "\ud83d\udcf1 Contas neste telefone", "\ud83d\udcf1 \u0627\u0644\u062d\u0633\u0627\u0628\u0627\u062a \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0647\u0627\u062a\u0641", "\ud83d\udcf1 Akaunti kwenye simu hii"],["Touchez un compte pour vous connecter sans mot de passe.", "Tap an account to log in without a password.", "Toca una cuenta para entrar sin contrase\u00f1a.", "Toque em uma conta para entrar sem senha.", "\u0627\u0644\u0645\u0633 \u062d\u0633\u0627\u0628\u0627\u064b \u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u062f\u0648\u0646 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631.", "Gusa akaunti ili uingie bila nenosiri."],["\u2795 Utiliser un autre compte", "\u2795 Use another account", "\u2795 Usar otra cuenta", "\u2795 Usar outra conta", "\u2795 \u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u062d\u0633\u0627\u0628 \u0622\u062e\u0631", "\u2795 Tumia akaunti nyingine"],["Session expir\u00e9e : reconnectez-vous avec votre mot de passe.", "Session expired: log in again with your password.", "Sesi\u00f3n caducada: vuelve a iniciar sesi\u00f3n con tu contrase\u00f1a.", "Sess\u00e3o expirada: entre novamente com sua senha.", "\u0627\u0646\u062a\u0647\u062a \u0627\u0644\u062c\u0644\u0633\u0629: \u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0645\u062c\u062f\u062f\u0627\u064b \u0628\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631.", "Kipindi kimeisha: ingia tena kwa nenosiri lako."],["Retirer ce compte de ce t\u00e9l\u00e9phone ?", "Remove this account from this phone?", "\u00bfQuitar esta cuenta de este tel\u00e9fono?", "Remover esta conta deste telefone?", "\u0625\u0632\u0627\u0644\u0629 \u0647\u0630\u0627 \u0627\u0644\u062d\u0633\u0627\u0628 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0647\u0627\u062a\u0641\u061f", "Ondoa akaunti hii kwenye simu hii?"],["\u2705 Vid\u00e9o publi\u00e9e", "\u2705 Video published", "\u2705 V\u00eddeo publicado", "\u2705 V\u00eddeo publicado", "\u2705 \u062a\u0645 \u0646\u0634\u0631 \u0627\u0644\u0641\u064a\u062f\u064a\u0648", "\u2705 Video imechapishwa"],["Lecture de la vid\u00e9o\u2026", "Reading the video\u2026", "Leyendo el v\u00eddeo\u2026", "Lendo o v\u00eddeo\u2026", "\u062c\u0627\u0631\u064d \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648\u2026", "Inasoma video\u2026"],["Envoi en cours\u2026 (patientez, cela peut prendre une minute)", "Uploading\u2026 (please wait, this can take a minute)", "Enviando\u2026 (espera, puede tardar un minuto)", "Enviando\u2026 (aguarde, pode levar um minuto)", "\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026 (\u0627\u0646\u062a\u0638\u0631\u060c \u0642\u062f \u064a\u0633\u062a\u063a\u0631\u0642 \u062f\u0642\u064a\u0642\u0629)", "Inatuma\u2026 (subiri, inaweza kuchukua dakika moja)"], ["\ud83d\udc65 Groupes", "\ud83d\udc65 Groups", "\ud83d\udc65 Grupos", "\ud83d\udc65 Grupos", "\ud83d\udc65 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0627\u062a", "\ud83d\udc65 Vikundi"],["\u2795 Nouveau groupe", "\u2795 New group", "\u2795 Nuevo grupo", "\u2795 Novo grupo", "\u2795 \u0645\u062c\u0645\u0648\u0639\u0629 \u062c\u062f\u064a\u062f\u0629", "\u2795 Kikundi kipya"],["Nom du groupe", "Group name", "Nombre del grupo", "Nome do grupo", "\u0627\u0633\u0645 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629", "Jina la kikundi"],["Choisir les membres (parmi vos amis)", "Choose members (from your friends)", "Elige miembros (entre tus amigos)", "Escolha os membros (entre seus amigos)", "\u0627\u062e\u062a\u0631 \u0627\u0644\u0623\u0639\u0636\u0627\u0621 (\u0645\u0646 \u0623\u0635\u062f\u0642\u0627\u0626\u0643)", "Chagua wanachama (kati ya marafiki zako)"],["Cr\u00e9er le groupe", "Create the group", "Crear el grupo", "Criar o grupo", "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629", "Unda kikundi"],["Aucun groupe pour le moment.", "No groups yet.", "A\u00fan no hay grupos.", "Ainda n\u00e3o h\u00e1 grupos.", "\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0628\u0639\u062f.", "Hakuna vikundi bado."],["Message au groupe\u2026", "Message to the group\u2026", "Mensaje al grupo\u2026", "Mensagem para o grupo\u2026", "\u0631\u0633\u0627\u0644\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629\u2026", "Ujumbe kwa kikundi\u2026"],["Membres", "Members", "Miembros", "Membros", "\u0627\u0644\u0623\u0639\u0636\u0627\u0621", "Wanachama"],["Ajouter des amis", "Add friends", "A\u00f1adir amigos", "Adicionar amigos", "\u0625\u0636\u0627\u0641\u0629 \u0623\u0635\u062f\u0642\u0627\u0621", "Ongeza marafiki"],["Ajouter", "Add", "A\u00f1adir", "Adicionar", "\u0625\u0636\u0627\u0641\u0629", "Ongeza"],["\ud83d\udeaa Quitter le groupe", "\ud83d\udeaa Leave the group", "\ud83d\udeaa Salir del grupo", "\ud83d\udeaa Sair do grupo", "\ud83d\udeaa \u0645\u063a\u0627\u062f\u0631\u0629 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629", "\ud83d\udeaa Ondoka kwenye kikundi"],["\u2b07\ufe0f T\u00e9l\u00e9charger", "\u2b07\ufe0f Download", "\u2b07\ufe0f Descargar", "\u2b07\ufe0f Baixar", "\u2b07\ufe0f \u062a\u0646\u0632\u064a\u0644", "\u2b07\ufe0f Pakua"],["Monde", "World", "Mundo", "Mundo", "\u0627\u0644\u0639\u0627\u0644\u0645", "Dunia"],["Afrique", "Africa", "\u00c1frica", "\u00c1frica", "\u0623\u0641\u0631\u064a\u0642\u064a\u0627", "Afrika"],["Europe", "Europe", "Europa", "Europa", "\u0623\u0648\u0631\u0648\u0628\u0627", "Ulaya"],["Am\u00e9riques", "Americas", "Am\u00e9ricas", "Am\u00e9ricas", "\u0627\u0644\u0623\u0645\u0631\u064a\u0643\u062a\u0627\u0646", "Amerika"],["Asie-Pacifique", "Asia-Pacific", "Asia-Pac\u00edfico", "\u00c1sia-Pac\u00edfico", "\u0622\u0633\u064a\u0627 \u0648\u0627\u0644\u0645\u062d\u064a\u0637 \u0627\u0644\u0647\u0627\u062f\u0626", "Asia-Pasifiki"],["Moyen-Orient", "Middle East", "Oriente Medio", "Oriente M\u00e9dio", "\u0627\u0644\u0634\u0631\u0642 \u0627\u0644\u0623\u0648\u0633\u0637", "Mashariki ya Kati"],["\ud83d\udccd Pays", "\ud83d\udccd Country", "\ud83d\udccd Pa\u00eds", "\ud83d\udccd Pa\u00eds", "\ud83d\udccd \u0628\u0644\u062f", "\ud83d\udccd Nchi"],["\u00c0 la une", "Top stories", "Destacadas", "Destaques", "\u0623\u0628\u0631\u0632 \u0627\u0644\u0623\u062e\u0628\u0627\u0631", "Habari kuu"],["\u00c9conomie", "Business", "Econom\u00eda", "Economia", "\u0627\u0642\u062a\u0635\u0627\u062f", "Uchumi"],["Sport", "Sports", "Deportes", "Esportes", "\u0631\u064a\u0627\u0636\u0629", "Michezo"],["Sant\u00e9", "Health", "Salud", "Sa\u00fade", "\u0635\u062d\u0629", "Afya"],["Science", "Science", "Ciencia", "Ci\u00eancia", "\u0639\u0644\u0648\u0645", "Sayansi"],["Technologie", "Technology", "Tecnolog\u00eda", "Tecnologia", "\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627", "Teknolojia"],["Culture", "Entertainment", "Cultura", "Cultura", "\u062b\u0642\u0627\u0641\u0629 \u0648\u0641\u0646", "Burudani"], ["Actualit\xE9s", "News", "Noticias", "Not\xEDcias", "\u0627\u0644\u0623\u062E\u0628\u0627\u0631", "Habari"], ["Fil", "Feed", "Inicio", "In\xEDcio", "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", "Mwanzo"], ["Vid\xE9os", "Videos", "V\xEDdeos", "V\xEDdeos", "\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A", "Video"], ["Messages", "Messages", "Mensajes", "Mensagens", "\u0627\u0644\u0631\u0633\u0627\u0626\u0644", "Ujumbe"], ["Moi", "Me", "Yo", "Eu", "\u0623\u0646\u0627", "Mimi"], ["D\xE9connexion", "Log out", "Cerrar sesi\xF3n", "Sair", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C", "Toka"], ["Connectez-vous au monde entier", "Connect with the whole world", "Con\xE9ctate con todo el mundo", "Conecte-se com o mundo inteiro", "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0639\u0627\u0644\u0645 \u0628\u0623\u0633\u0631\u0647", "Ungana na dunia nzima"], ["Se connecter", "Log in", "Iniciar sesi\xF3n", "Entrar", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "Ingia"], ["Cr\xE9er mon compte", "Create my account", "Crear mi cuenta", "Criar minha conta", "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628\u064A", "Fungua akaunti yangu"], ["Pas de compte ? Cr\xE9er mon compte", "No account? Create one", "\xBFSin cuenta? Crea una", "Sem conta? Crie uma", "\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F \u0623\u0646\u0634\u0626 \u062D\u0633\u0627\u0628\u064B\u0627", "Huna akaunti? Fungua moja"], ["J'ai d\xE9j\xE0 un compte", "I already have an account", "Ya tengo una cuenta", "J\xE1 tenho uma conta", "\u0644\u062F\u064A \u062D\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644", "Nina akaunti tayari"], ["Mot de passe oubli\xE9 ?", "Forgot password?", "\xBFOlvidaste tu contrase\xF1a?", "Esqueceu a senha?", "\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F", "Umesahau nenosiri?"], ["E-mail *", "Email *", "Correo electr\xF3nico *", "E-mail *", "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A *", "Barua pepe *"], ["Mot de passe * (8 caract\xE8res min.)", "Password * (min. 8 characters)", "Contrase\xF1a * (m\xEDn. 8 caracteres)", "Senha * (m\xEDn. 8 caracteres)", "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 * (8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)", "Nenosiri * (angalau herufi 8)"], ["Pr\xE9nom *", "First name *", "Nombre *", "Nome *", "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644 *", "Jina la kwanza *"], ["Nom *", "Last name *", "Apellido *", "Sobrenome *", "\u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629 *", "Jina la ukoo *"], ["Post-nom", "Middle name", "Segundo apellido", "Nome do meio", "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0633\u0637", "Jina la kati"], ["Sexe", "Gender", "Sexo", "Sexo", "\u0627\u0644\u062C\u0646\u0633", "Jinsia"], ["Masculin", "Male", "Masculino", "Masculino", "\u0630\u0643\u0631", "Mwanaume"], ["F\xE9minin", "Female", "Femenino", "Feminino", "\u0623\u0646\u062B\u0649", "Mwanamke"], ["Autre", "Other", "Otro", "Outro", "\u0622\u062E\u0631", "Nyingine"], ["Naissance *", "Birth date *", "Nacimiento *", "Nascimento *", "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F *", "Kuzaliwa *"], ["Nationalit\xE9", "Nationality", "Nacionalidad", "Nacionalidade", "\u0627\u0644\u062C\u0646\u0633\u064A\u0629", "Utaifa"], ["Pays de r\xE9sidence *", "Country of residence *", "Pa\xEDs de residencia *", "Pa\xEDs de resid\xEAncia *", "\u0628\u0644\u062F \u0627\u0644\u0625\u0642\u0627\u0645\u0629 *", "Nchi unayoishi *"], ["Province / r\xE9gion", "Province / region", "Provincia / regi\xF3n", "Prov\xEDncia / regi\xE3o", "\u0627\u0644\u0645\u0642\u0627\u0637\u0639\u0629 / \u0627\u0644\u0645\u0646\u0637\u0642\u0629", "Mkoa / kanda"], ["Ville *", "City *", "Ciudad *", "Cidade *", "\u0627\u0644\u0645\u062F\u064A\u0646\u0629 *", "Mji *"], ["T\xE9l\xE9phone *", "Phone *", "Tel\xE9fono *", "Telefone *", "\u0627\u0644\u0647\u0627\u062A\u0641 *", "Simu *"], ["Adresse", "Address", "Direcci\xF3n", "Endere\xE7o", "\u0627\u0644\u0639\u0646\u0648\u0627\u0646", "Anwani"], ["\u{1F4F7} Photo de profil", "\u{1F4F7} Profile photo", "\u{1F4F7} Foto de perfil", "\u{1F4F7} Foto de perfil", "\u{1F4F7} \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A", "\u{1F4F7} Picha ya wasifu"], ["Quoi de neuf ?", "What's new?", "\xBFQu\xE9 hay de nuevo?", "O que h\xE1 de novo?", "\u0645\u0627 \u0627\u0644\u062C\u062F\u064A\u062F\u061F", "Habari gani?"], ["Activit\xE9\u2026", "Activity\u2026", "Actividad\u2026", "Atividade\u2026", "\u0627\u0644\u0646\u0634\u0627\u0637\u2026", "Shughuli\u2026"], ["\u{1F60A} Heureux", "\u{1F60A} Happy", "\u{1F60A} Feliz", "\u{1F60A} Feliz", "\u{1F60A} \u0633\u0639\u064A\u062F", "\u{1F60A} Furaha"], ["\u{1F3B5} J'\xE9coute", "\u{1F3B5} Listening", "\u{1F3B5} Escuchando", "\u{1F3B5} Ouvindo", "\u{1F3B5} \u0623\u0633\u062A\u0645\u0639", "\u{1F3B5} Nasikiliza"], ["\u{1F37D}\uFE0F Je mange", "\u{1F37D}\uFE0F Eating", "\u{1F37D}\uFE0F Comiendo", "\u{1F37D}\uFE0F Comendo", "\u{1F37D}\uFE0F \u0622\u0643\u0644", "\u{1F37D}\uFE0F Nakula"], ["\u2708\uFE0F Je voyage", "\u2708\uFE0F Traveling", "\u2708\uFE0F Viajando", "\u2708\uFE0F Viajando", "\u2708\uFE0F \u0623\u0633\u0627\u0641\u0631", "\u2708\uFE0F Nasafiri"], ["\u{1F4DA} J'\xE9tudie", "\u{1F4DA} Studying", "\u{1F4DA} Estudiando", "\u{1F4DA} Estudando", "\u{1F4DA} \u0623\u062F\u0631\u0633", "\u{1F4DA} Nasoma"], ["\u{1F4BC} Je travaille", "\u{1F4BC} Working", "\u{1F4BC} Trabajando", "\u{1F4BC} Trabalhando", "\u{1F4BC} \u0623\u0639\u0645\u0644", "\u{1F4BC} Nafanya kazi"], ["Publier", "Post", "Publicar", "Publicar", "\u0646\u0634\u0631", "Chapisha"], ["\u{1F3A4} Vocal", "\u{1F3A4} Voice", "\u{1F3A4} Voz", "\u{1F3A4} Voz", "\u{1F3A4} \u0635\u0648\u062A", "\u{1F3A4} Sauti"], ["\u{1F3AC} Courtes vid\xE9os", "\u{1F3AC} Short videos", "\u{1F3AC} V\xEDdeos cortos", "\u{1F3AC} V\xEDdeos curtos", "\u{1F3AC} \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0642\u0635\u064A\u0631\u0629", "\u{1F3AC} Video fupi"], ["L\xE9gende (facultatif)", "Caption (optional)", "Descripci\xF3n (opcional)", "Legenda (opcional)", "\u0648\u0635\u0641 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)", "Maelezo (hiari)"], ["\uFF0B Publier une vid\xE9o (60 s, 25 Mo max)", "\uFF0B Post a video (60 s, 25 MB max)", "\uFF0B Publicar un v\xEDdeo (60 s, 25 MB m\xE1x.)", "\uFF0B Publicar um v\xEDdeo (60 s, 25 MB m\xE1x.)", "\uFF0B \u0627\u0646\u0634\u0631 \u0641\u064A\u062F\u064A\u0648 (60 \u062B\u0627\u0646\u064A\u0629\u060C 25 \u0645\u064A\u063A\u0627\u0628\u0627\u064A\u062A)", "\uFF0B Chapisha video (sekunde 60, MB 25)"], ["\u{1F4AC} Messages", "\u{1F4AC} Messages", "\u{1F4AC} Mensajes", "\u{1F4AC} Mensagens", "\u{1F4AC} \u0627\u0644\u0631\u0633\u0627\u0626\u0644", "\u{1F4AC} Ujumbe"], ["Rechercher un ami\u2026", "Search for a friend\u2026", "Buscar un amigo\u2026", "Procurar um amigo\u2026", "\u0627\u0628\u062D\u062B \u0639\u0646 \u0635\u062F\u064A\u0642\u2026", "Tafuta rafiki\u2026"], ["Message priv\xE9\u2026", "Private message\u2026", "Mensaje privado\u2026", "Mensagem privada\u2026", "\u0631\u0633\u0627\u0644\u0629 \u062E\u0627\u0635\u0629\u2026", "Ujumbe wa faragha\u2026"], ["Envoyer", "Send", "Enviar", "Enviar", "\u0625\u0631\u0633\u0627\u0644", "Tuma"], ["Rechercher par nom, ville ou pays\u2026", "Search by name, city or country\u2026", "Buscar por nombre, ciudad o pa\xEDs\u2026", "Pesquisar por nome, cidade ou pa\xEDs\u2026", "\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0623\u0648 \u0627\u0644\u0628\u0644\u062F\u2026", "Tafuta kwa jina, mji au nchi\u2026"], ["\u270F\uFE0F Modifier mon profil", "\u270F\uFE0F Edit my profile", "\u270F\uFE0F Editar mi perfil", "\u270F\uFE0F Editar meu perfil", "\u270F\uFE0F \u062A\u0639\u062F\u064A\u0644 \u0645\u0644\u0641\u064A", "\u270F\uFE0F Hariri wasifu wangu"], ["Photo de profil", "Profile photo", "Foto de perfil", "Foto de perfil", "\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A", "Picha ya wasifu"], ["\xC0 propos de moi", "About me", "Sobre m\xED", "Sobre mim", "\u0646\u0628\u0630\u0629 \u0639\u0646\u064A", "Kunihusu"], ["Pays de r\xE9sidence", "Country of residence", "Pa\xEDs de residencia", "Pa\xEDs de resid\xEAncia", "\u0628\u0644\u062F \u0627\u0644\u0625\u0642\u0627\u0645\u0629", "Nchi ninayoishi"], ["Ville", "City", "Ciudad", "Cidade", "\u0627\u0644\u0645\u062F\u064A\u0646\u0629", "Mji"], ["Pays d'origine", "Country of origin", "Pa\xEDs de origen", "Pa\xEDs de origem", "\u0628\u0644\u062F \u0627\u0644\u0623\u0635\u0644", "Nchi ya asili"], ["Province d'origine", "Province of origin", "Provincia de origen", "Prov\xEDncia de origem", "\u0645\u0642\u0627\u0637\u0639\u0629 \u0627\u0644\u0623\u0635\u0644", "Mkoa wa asili"], ["Profession", "Occupation", "Profesi\xF3n", "Profiss\xE3o", "\u0627\u0644\u0645\u0647\u0646\u0629", "Taaluma"], ["Employeur", "Employer", "Empleador", "Empregador", "\u062C\u0647\u0629 \u0627\u0644\u0639\u0645\u0644", "Mwajiri"], ["\xC9tudes", "Education", "Estudios", "Estudos", "\u0627\u0644\u062F\u0631\u0627\u0633\u0629", "Masomo"], ["Situation", "Relationship", "Situaci\xF3n", "Situa\xE7\xE3o", "\u0627\u0644\u062D\u0627\u0644\u0629", "Hali"], ["C\xE9libataire", "Single", "Soltero/a", "Solteiro(a)", "\u0623\u0639\u0632\u0628", "Sijaoa"], ["En couple", "In a relationship", "En pareja", "Em um relacionamento", "\u0641\u064A \u0639\u0644\u0627\u0642\u0629", "Katika uhusiano"], ["Mari\xE9(e)", "Married", "Casado/a", "Casado(a)", "\u0645\u062A\u0632\u0648\u062C", "Nimeoa/Nimeolewa"], ["Divorc\xE9(e)", "Divorced", "Divorciado/a", "Divorciado(a)", "\u0645\u0637\u0644\u0642", "Nimeachana"], ["Veuf / veuve", "Widowed", "Viudo/a", "Vi\xFAvo(a)", "\u0623\u0631\u0645\u0644", "Mjane / mgane"], ["Langues", "Languages", "Idiomas", "Idiomas", "\u0627\u0644\u0644\u063A\u0627\u062A", "Lugha"], ["Centres d'int\xE9r\xEAt", "Interests", "Intereses", "Interesses", "\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u0627\u062A", "Mapendeleo"], ["Site web", "Website", "Sitio web", "Site", "\u0645\u0648\u0642\u0639 \u0648\u064A\u0628", "Tovuti"], ["Enregistrer mon profil", "Save my profile", "Guardar mi perfil", "Salvar meu perfil", "\u062D\u0641\u0638 \u0645\u0644\u0641\u064A", "Hifadhi wasifu wangu"], ["\u{1F514} Notifications", "\u{1F514} Notifications", "\u{1F514} Notificaciones", "\u{1F514} Notifica\xE7\xF5es", "\u{1F514} \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", "\u{1F514} Arifa"], ["\u{1F514} Activer les notifications du t\xE9l\xE9phone", "\u{1F514} Enable phone notifications", "\u{1F514} Activar notificaciones del tel\xE9fono", "\u{1F514} Ativar notifica\xE7\xF5es do telefone", "\u{1F514} \u062A\u0641\u0639\u064A\u0644 \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0647\u0627\u062A\u0641", "\u{1F514} Washa arifa za simu"], ["\u{1F4AC} Messages priv\xE9s", "\u{1F4AC} Private messages", "\u{1F4AC} Mensajes privados", "\u{1F4AC} Mensagens privadas", "\u{1F4AC} \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062E\u0627\u0635\u0629", "\u{1F4AC} Ujumbe wa faragha"], ["\u{1F465} Invitations d'amis", "\u{1F465} Friend invitations", "\u{1F465} Invitaciones de amistad", "\u{1F465} Convites de amizade", "\u{1F465} \u062F\u0639\u0648\u0627\u062A \u0627\u0644\u0635\u062F\u0627\u0642\u0629", "\u{1F465} Mialiko ya urafiki"], ["\u{1F49C} Commentaires et j'aime", "\u{1F49C} Comments and likes", "\u{1F49C} Comentarios y me gusta", "\u{1F49C} Coment\xE1rios e curtidas", "\u{1F49C} \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0648\u0627\u0644\u0625\u0639\u062C\u0627\u0628\u0627\u062A", "\u{1F49C} Maoni na vipendwa"], ["\u{1F382} Anniversaires", "\u{1F382} Birthdays", "\u{1F382} Cumplea\xF1os", "\u{1F382} Anivers\xE1rios", "\u{1F382} \u0623\u0639\u064A\u0627\u062F \u0627\u0644\u0645\u064A\u0644\u0627\u062F", "\u{1F382} Siku za kuzaliwa"], ["\u{1F3AC} Nouvelles vid\xE9os", "\u{1F3AC} New videos", "\u{1F3AC} Nuevos v\xEDdeos", "\u{1F3AC} Novos v\xEDdeos", "\u{1F3AC} \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u062C\u062F\u064A\u062F\u0629", "\u{1F3AC} Video mpya"], ["\u{1F310} Langue", "\u{1F310} Language", "\u{1F310} Idioma", "\u{1F310} Idioma", "\u{1F310} \u0627\u0644\u0644\u063A\u0629", "\u{1F310} Lugha"], ["\u{1F465} Mes amis et invitations", "\u{1F465} My friends and invitations", "\u{1F465} Mis amigos e invitaciones", "\u{1F465} Meus amigos e convites", "\u{1F465} \u0623\u0635\u062F\u0642\u0627\u0626\u064A \u0648\u062F\u0639\u0648\u0627\u062A\u064A", "\u{1F465} Marafiki na mialiko yangu"], ["\u{1F465} Amis", "\u{1F465} Friends", "\u{1F465} Amigos", "\u{1F465} Amigos", "\u{1F465} \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621", "\u{1F465} Marafiki"], ["Amis", "Friends", "Amigos", "Amigos", "\u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621", "Marafiki"], ["Re\xE7ues", "Received", "Recibidas", "Recebidos", "\u0627\u0644\u0648\u0627\u0631\u062F\u0629", "Zilizopokelewa"], ["Envoy\xE9es", "Sent", "Enviadas", "Enviados", "\u0627\u0644\u0645\u0631\u0633\u0644\u0629", "Zilizotumwa"], ["D\xE9couvrir", "Discover", "Descubrir", "Descobrir", "\u0627\u0643\u062A\u0634\u0641", "Gundua"], ["Inviter", "Invite", "Invitar", "Convidar", "\u062F\u0639\u0648\u0629", "Alika"], ["Accepter", "Accept", "Aceptar", "Aceitar", "\u0642\u0628\u0648\u0644", "Kubali"], ["Refuser", "Decline", "Rechazar", "Recusar", "\u0631\u0641\u0636", "Kataa"], ["Retirer", "Remove", "Quitar", "Remover", "\u0625\u0632\u0627\u0644\u0629", "Ondoa"], ["R\xE9inviter", "Invite again", "Invitar de nuevo", "Convidar de novo", "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062F\u0639\u0648\u0629", "Alika tena"], ["\u{1F44B} Vous invite", "\u{1F44B} Invites you", "\u{1F44B} Te invita", "\u{1F44B} Convida voc\xEA", "\u{1F44B} \u064A\u062F\u0639\u0648\u0643", "\u{1F44B} Anakualika"], ["\u23F3 En attente de confirmation", "\u23F3 Awaiting confirmation", "\u23F3 Pendiente de confirmaci\xF3n", "\u23F3 Aguardando confirma\xE7\xE3o", "\u23F3 \u0641\u064A \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062A\u0623\u0643\u064A\u062F", "\u23F3 Inasubiri uthibitisho"], ["\u23F3 Invitation en attente de confirmation", "\u23F3 Invitation awaiting confirmation", "\u23F3 Invitaci\xF3n pendiente de confirmaci\xF3n", "\u23F3 Convite aguardando confirma\xE7\xE3o", "\u23F3 \u0627\u0644\u062F\u0639\u0648\u0629 \u0641\u064A \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u062A\u0623\u0643\u064A\u062F", "\u23F3 Mwaliko unasubiri uthibitisho"], ["\u2705 Invitation accept\xE9e", "\u2705 Invitation accepted", "\u2705 Invitaci\xF3n aceptada", "\u2705 Convite aceito", "\u2705 \u062A\u0645 \u0642\u0628\u0648\u0644 \u0627\u0644\u062F\u0639\u0648\u0629", "\u2705 Mwaliko umekubaliwa"], ["\u274C Invitation refus\xE9e", "\u274C Invitation declined", "\u274C Invitaci\xF3n rechazada", "\u274C Convite recusado", "\u274C \u062A\u0645 \u0631\u0641\u0636 \u0627\u0644\u062F\u0639\u0648\u0629", "\u274C Mwaliko umekataliwa"], ["Aucun ami pour le moment. Invitez des membres dans \xAB D\xE9couvrir \xBB.", "No friends yet. Invite members in \u201CDiscover\u201D.", "A\xFAn no tienes amigos. Invita a miembros en \xABDescubrir\xBB.", "Ainda n\xE3o tem amigos. Convide membros em \xABDescobrir\xBB.", "\u0644\u0627 \u0623\u0635\u062F\u0642\u0627\u0621 \u0628\u0639\u062F. \u0627\u062F\u0639\u064F \u0623\u0639\u0636\u0627\u0621 \u0645\u0646 \xAB\u0627\u0643\u062A\u0634\u0641\xBB.", "Bado huna marafiki. Waalike wanachama kupitia \xABGundua\xBB."], ["Aucune invitation re\xE7ue.", "No invitations received.", "Ninguna invitaci\xF3n recibida.", "Nenhum convite recebido.", "\u0644\u0627 \u062A\u0648\u062C\u062F \u062F\u0639\u0648\u0627\u062A \u0648\u0627\u0631\u062F\u0629.", "Hakuna mialiko iliyopokelewa."], ["Aucune invitation envoy\xE9e.", "No invitations sent.", "Ninguna invitaci\xF3n enviada.", "Nenhum convite enviado.", "\u0644\u0627 \u062A\u0648\u062C\u062F \u062F\u0639\u0648\u0627\u062A \u0645\u0631\u0633\u0644\u0629.", "Hakuna mialiko iliyotumwa."], ["Aucun membre \xE0 inviter pour le moment.", "No members to invite yet.", "No hay miembros para invitar por ahora.", "Nenhum membro para convidar por enquanto.", "\u0644\u0627 \u064A\u0648\u062C\u062F \u0623\u0639\u0636\u0627\u0621 \u0644\u062F\u0639\u0648\u062A\u0647\u0645 \u062D\u0627\u0644\u064A\u064B\u0627.", "Hakuna wanachama wa kualika kwa sasa."], ["\u{1F4F2} Inviter mes contacts", "\u{1F4F2} Invite my contacts", "\u{1F4F2} Invitar a mis contactos", "\u{1F4F2} Convidar meus contatos", "\u{1F4F2} \u0627\u062F\u0639\u064F \u062C\u0647\u0627\u062A \u0627\u062A\u0635\u0627\u0644\u064A", "\u{1F4F2} Alika wasiliani wangu"], ["Envoyez une invitation avec le lien de l'application par SMS, WhatsApp\u2026", "Send an invitation with the app link by SMS, WhatsApp\u2026", "Env\xEDa una invitaci\xF3n con el enlace de la app por SMS, WhatsApp\u2026", "Envie um convite com o link do app por SMS, WhatsApp\u2026", "\u0623\u0631\u0633\u0644 \u062F\u0639\u0648\u0629 \u0645\u0639 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0628\u0631 SMS \u0623\u0648 \u0648\u0627\u062A\u0633\u0627\u0628\u2026", "Tuma mwaliko wenye kiungo cha programu kwa SMS, WhatsApp\u2026"], ["Votre premier message enverra aussi une invitation d'ami (3 messages maximum avant acceptation).", "Your first message will also send a friend invitation (3 messages max before acceptance).", "Tu primer mensaje enviar\xE1 tambi\xE9n una invitaci\xF3n de amistad (m\xE1x. 3 mensajes antes de aceptar).", "Sua primeira mensagem enviar\xE1 tamb\xE9m um convite de amizade (m\xE1x. 3 mensagens antes da aceita\xE7\xE3o).", "\u0633\u062A\u064F\u0631\u0633\u0644 \u0631\u0633\u0627\u0644\u062A\u0643 \u0627\u0644\u0623\u0648\u0644\u0649 \u062F\u0639\u0648\u0629 \u0635\u062F\u0627\u0642\u0629 \u0623\u064A\u0636\u064B\u0627 (3 \u0631\u0633\u0627\u0626\u0644 \u0643\u062D\u062F \u0623\u0642\u0635\u0649 \u0642\u0628\u0644 \u0627\u0644\u0642\u0628\u0648\u0644).", "Ujumbe wako wa kwanza utatuma pia mwaliko wa urafiki (ujumbe 3 tu kabla ya kukubaliwa)."], ["\u{1F44B} Cette personne vous invite.", "\u{1F44B} This person invited you.", "\u{1F44B} Esta persona te invita.", "\u{1F44B} Esta pessoa convidou voc\xEA.", "\u{1F44B} \u0647\u0630\u0627 \u0627\u0644\u0634\u062E\u0635 \u064A\u062F\u0639\u0648\u0643.", "\u{1F44B} Mtu huyu amekualika."], ["\u{1F7E2} En ligne", "\u{1F7E2} Online", "\u{1F7E2} En l\xEDnea", "\u{1F7E2} Online", "\u{1F7E2} \u0645\u062A\u0635\u0644", "\u{1F7E2} Yupo mtandaoni"], ["Hors ligne", "Offline", "Desconectado", "Offline", "\u063A\u064A\u0631 \u0645\u062A\u0635\u0644", "Hayupo mtandaoni"], ["Dites bonjour \u{1F44B}", "Say hello \u{1F44B}", "Saluda \u{1F44B}", "Diga ol\xE1 \u{1F44B}", "\u0642\u0644 \u0645\u0631\u062D\u0628\u064B\u0627 \u{1F44B}", "Sema habari \u{1F44B}"], ["\u{1F3A4} Message vocal", "\u{1F3A4} Voice message", "\u{1F3A4} Mensaje de voz", "\u{1F3A4} Mensagem de voz", "\u{1F3A4} \u0631\u0633\u0627\u0644\u0629 \u0635\u0648\u062A\u064A\u0629", "\u{1F3A4} Ujumbe wa sauti"], ["Vous :", "You:", "T\xFA:", "Voc\xEA:", "\u0623\u0646\u062A:", "Wewe:"], ["Souhaiter \u{1F389}", "Wish \u{1F389}", "Felicitar \u{1F389}", "Parabenizar \u{1F389}", "\u062A\u0647\u0646\u0626\u0629 \u{1F389}", "Tuma pongezi \u{1F389}"], ["Monde", "World", "Mundo", "Mundo", "\u0627\u0644\u0639\u0627\u0644\u0645", "Dunia"], ["Afrique", "Africa", "\xC1frica", "\xC1frica", "\u0623\u0641\u0631\u064A\u0642\u064A\u0627", "Afrika"], ["Europe", "Europe", "Europa", "Europa", "\u0623\u0648\u0631\u0648\u0628\u0627", "Ulaya"], ["Am\xE9riques", "Americas", "Am\xE9rica", "Am\xE9ricas", "\u0627\u0644\u0623\u0645\u0631\u064A\u0643\u062A\u0627\u0646", "Amerika"], ["Asie-Pacifique", "Asia-Pacific", "Asia-Pac\xEDfico", "\xC1sia-Pac\xEDfico", "\u0622\u0633\u064A\u0627 \u0648\u0627\u0644\u0645\u062D\u064A\u0637 \u0627\u0644\u0647\u0627\u062F\u0626", "Asia-Pasifiki"], ["Moyen-Orient", "Middle East", "Oriente Medio", "Oriente M\xE9dio", "\u0627\u0644\u0634\u0631\u0642 \u0627\u0644\u0623\u0648\u0633\u0637", "Mashariki ya Kati"], ["Lire l'article", "Read article", "Leer art\xEDculo", "Ler artigo", "\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0642\u0627\u0644", "Soma makala"], ["\u2197 Partager", "\u2197 Share", "\u2197 Compartir", "\u2197 Compartilhar", "\u2197 \u0645\u0634\u0627\u0631\u0643\u0629", "\u2197 Shiriki"], ["Chargement\u2026", "Loading\u2026", "Cargando\u2026", "Carregando\u2026", "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026", "Inapakia\u2026"]].forEach((r) => {
    for (let i = 1; i < 6; i++) (DICT[LANGS[i]] = DICT[LANGS[i]] || {})[r[0]] = r[i];
  });
  [["Actualités indisponibles.","News unavailable.","Noticias no disponibles.","Notícias indisponíveis.","الأخبار غير متاحة.","Habari hazipatikani."],["Aucune publication. Soyez le premier !","No posts yet. Be the first!","Aún no hay publicaciones. ¡Sé el primero!","Nenhuma publicação ainda. Seja o primeiro!","لا منشورات بعد. كن الأول!","Hakuna machapisho bado. Kuwa wa kwanza!"],["Aucune vidéo pour le moment.","No videos yet.","Aún no hay vídeos.","Nenhum vídeo ainda.","لا فيديوهات بعد.","Hakuna video bado."],["Réseaux : Facebook","Networks: Facebook","Redes: Facebook","Redes: Facebook","الشبكات: فيسبوك","Mitandao: Facebook"],["WhatsApp (numéro avec indicatif)","WhatsApp (number with country code)","WhatsApp (número con prefijo)","WhatsApp (número com código do país)","واتساب (الرقم مع رمز الدولة)","WhatsApp (namba na msimbo wa nchi)"],["Français, Lingala…","French, Lingala…","Francés, Lingala…","Francês, Lingala…","الفرنسية، اللينغالا…","Kifaransa, Kilingala…"],["Musique, football…","Music, football…","Música, fútbol…","Música, futebol…","الموسيقى، كرة القدم…","Muziki, mpira…"],["lien ou nom d'utilisateur","link or username","enlace o nombre de usuario","link ou nome de usuário","رابط أو اسم مستخدم","kiungo au jina la mtumiaji"]].forEach((r) => {
    for (let i = 1; i < 6; i++) DICT[LANGS[i]][r[0]] = r[i];
  });
  let LANG = localStorage.getItem("hx_lang") || (navigator.language || "fr").slice(0, 2);
  if (!LANGS.includes(LANG)) LANG = "fr";
  let D = DICT[LANG] || {};
  const T = (x) => LANG != "fr" && D[x] || x;
  function trNode(n) {
    if (n.nodeType == 3) {
      const p = n.parentNode && n.parentNode.nodeName;
      if (p == "SCRIPT" || p == "STYLE") return;
      if (n.__o === void 0) n.__o = n.nodeValue;
      const t = n.__o.trim(), d = LANG != "fr" && D[t];
      n.nodeValue = d ? n.__o.replace(t, d) : n.__o;
    } else if (n.nodeType == 1) {
      if (n.placeholder !== void 0) {
        if (n.__ph === void 0) n.__ph = n.placeholder;
        n.placeholder = LANG != "fr" && D[n.__ph] || n.__ph;
      }
      n.childNodes.forEach(trNode);
    }
  }
  function setLang(l) {
    LANG = l;
    D = DICT[l] || {};
    try {
      localStorage.setItem("hx_lang", l);
    } catch (e) {
    }
    document.documentElement.lang = l;
    document.documentElement.dir = l == "ar" ? "rtl" : "ltr";
    $("#langA").value = l;
    $("#langM").value = l;
    trNode(document.body);
  }
  new MutationObserver((ms) => {
    if (LANG != "fr") ms.forEach((m) => m.addedNodes.forEach(trNode));
  }).observe(document.body, { childList: true, subtree: true });
  $("#langA").onchange = (e) => setLang(e.target.value);
  $("#langM").onchange = (e) => setLang(e.target.value);
  setLang(LANG);
  const logo = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="none" stroke="#1e6bff" stroke-width="5" stroke-dasharray="90 20"/><circle cx="100" cy="100" r="82" fill="none" stroke="#12b76a" stroke-width="4" stroke-dasharray="60 25"/><circle cx="100" cy="100" r="72" fill="none" stroke="#e5383b" stroke-width="3" stroke-dasharray="30 20"/><polygon points="100,22 172,100 100,178 28,100" fill="#b9f2ff" stroke="#4ab8d8" stroke-width="3"/><polygon points="100,22 128,100 100,100 72,100" fill="#fff" opacity=".5"/><path d="M78 70v60M122 70v60M78 100h44" stroke="#1e6bff" stroke-width="13" stroke-linecap="round" fill="none"/><polygon points="100,2 108,12 100,22 92,12" fill="#1e6bff"/><polygon points="198,100 188,108 178,100 188,92" fill="#e5383b"/><polygon points="100,198 92,188 100,178 108,188" fill="#12b76a"/><polygon points="2,100 12,92 22,100 12,108" fill="#b9f2ff"/></svg>`;
  $("#lgb").innerHTML = logo(120);
  $("#lgs").innerHTML = logo(32);
  const AV = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Crect width='10' height='10' fill='%23cfd8ff'/%3E%3Ccircle cx='5' cy='4' r='2' fill='%231e6bff'/%3E%3Cellipse cx='5' cy='9' rx='3.5' ry='2.5' fill='%231e6bff'/%3E%3C/svg%3E";
  const av = (u, id, c = "av") => `<img class="${c}" ${id ? `data-u="${id}"` : ""} src="${esc(u || AV)}">`;
  const small = (f, m, q = 0.7) => new Promise((r) => {
    const i = new Image();
    i.onload = () => {
      const k = Math.min(1, m / Math.max(i.width, i.height)), c = document.createElement("canvas");
      c.width = i.width * k;
      c.height = i.height * k;
      c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
      c.toBlob(r, "image/jpeg", q);
    };
    i.src = URL.createObjectURL(f);
  });
  const up = async (b, file, ext, ct) => {
    const p = `${me.id}/${Date.now()}.${ext}`;
    const { error } = await sb.storage.from(b).upload(p, file, { contentType: ct || file.type || undefined });
    if (error) throw error;
    return sb.storage.from(b).getPublicUrl(p).data.publicUrl;
  };
  const mdNow = () => {
    const t = /* @__PURE__ */ new Date();
    return String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
  };
  const mdFr = (m) => {
    if (!m) return "";
    const [a, b] = m.split("-");
    return new Date(2e3, a - 1, +b).toLocaleDateString(LANG, { day: "numeric", month: "long" });
  };
  function badge(id, n, abs) {
    nb[id] = abs ? n : n ? nb[id] + n : 0;
    const e = $("#" + id);
    e.textContent = nb[id];
    e.hidden = !nb[id];
    document.title = (nb.bd + nb.bf ? `(${nb.bd + nb.bf}) ` : "") + "Hexa";
  }
  function note(k, t) {
    if (st[k] === false) return;
    const e = $("#ts");
    e.textContent = t;
    e.style.display = "block";
    setTimeout(() => e.style.display = "none", 3500);
    try {
      if (document.hidden && Notification.permission == "granted") new Notification("Hexa", { body: t });
    } catch (x) {
    }
  }
  const CD = ["Bas-Uele", "\xC9quateur", "Haut-Katanga", "Haut-Lomami", "Haut-Uele", "Ituri", "Kasa\xEF", "Kasa\xEF-Central", "Kasa\xEF-Oriental", "Kinshasa", "Kongo-Central", "Kwango", "Kwilu", "Lomami", "Lualaba", "Mai-Ndombe", "Maniema", "Mongala", "Nord-Kivu", "Nord-Ubangi", "Sankuru", "Sud-Kivu", "Sud-Ubangi", "Tanganyika", "Tshopo", "Tshuapa"];
  const rn = (() => {
    try {
      return new Intl.DisplayNames([LANG], { type: "region" });
    } catch (e) {
      return null;
    }
  })();
  const cname = (i, n) => {
    if (i === "CD") return "RD Congo";
    try {
      return rn && rn.of(i) || n;
    } catch (e) {
      return n;
    }
  };
  function geoSel(cid, pid, c0, p0) {
    const cs = $("#" + cid), ps = $("#" + pid);
    if (!geo) {
      for (const e of [cs, ps]) {
        const i = document.createElement("input");
        i.id = e.id;
        i.placeholder = e.dataset.ph || "";
        e.replaceWith(i);
      }
      $("#" + cid).value = c0 || "";
      $("#" + pid).value = p0 || "";
      return;
    }
    const L = geo.c.map(([i, n]) => [i, cname(i, n)]).sort((a, b) => a[1].localeCompare(b[1], LANG));
    cs.innerHTML = '<option value="">\u2014 Pays \u2014</option>' + L.map(([i, n]) => `<option value="${i}">${esc(n)}</option>`).join("");
    const fill = (s) => {
      const l = cs.value === "CD" ? CD : geo.s[cs.value] || [];
      ps.innerHTML = '<option value="">' + (cs.value ? l.length ? "\u2014 Province / r\xE9gion \u2014" : "Non applicable" : "\u2014 Choisir d'abord le pays \u2014") + "</option>" + l.map((n) => `<option>${esc(n)}</option>`).join("");
      if (s) ps.value = s;
    };
    cs.onchange = () => fill();
    if (c0) cs.value = c0;
    fill(p0);
  }
  const gc = (id) => {
    const e = $("#" + id);
    return e.tagName == "SELECT" ? { iso: e.value, name: e.value ? e.selectedOptions[0].text : "" } : { iso: "", name: e.value.trim() };
  };
  async function loadGeo() {
    try {
      geo = await (await fetch("geo.json")).json();
    } catch (e) {
      geo = null;
    }
  }
  $("#tg").onclick = (e) => {
    e.preventDefault();
    sign = !sign;
    $("#su").hidden = !sign;
    $("#ok").textContent = sign ? "Cr\xE9er mon compte" : "Se connecter";
    $("#tg").textContent = sign ? "J'ai d\xE9j\xE0 un compte" : "Pas de compte ? Cr\xE9er mon compte";
  };
  $("#rph").onchange = async (e) => {
    const f = e.target.files[0];
    if (f) {
      window.avb = await small(f, 200);
      $("#pav").src = URL.createObjectURL(avb);
    }
  };
  $("#ok").onclick = async () => {
    const v = (n) => $("#" + n).value.trim(), er = $("#er");
    er.textContent = "";
    const email = v("em"), password = $("#pw").value;
    if (!email || password.length < 8) return er.textContent = "E-mail et mot de passe (8 caract\xE8res min.) requis.";
    if (sign) {
      const c = gc("f7"), p = gc("f8");
      if (!v("f1") || !v("f2") || !v("f5") || !c.name || !v("f11") || !v("f10")) return er.textContent = "Remplissez les champs marqu\xE9s *";
      const d = { prenom: v("f1"), nom: v("f2"), postnom: v("f3"), sexe: v("f4"), naissance: v("f5"), nationalite: v("f6"), iso: c.iso, province: p.name, adresse: v("f9"), tel: v("f10") };
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name: d.prenom + " " + d.nom, country: c.name, city: v("f11"), details: d } } });
      if (error) return er.textContent = error.message;
      if (!data.session) return er.textContent = "Compte cr\xE9\xE9. Confirmez votre e-mail puis connectez-vous.";
      if (window.avb) {
        try {
          localStorage.setItem("hx_av", await new Promise((r) => {
            const f = new FileReader();
            f.onload = () => r(f.result);
            f.readAsDataURL(avb);
          }));
        } catch (e) {
        }
      }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return er.textContent = "Identifiants incorrects.";
    }
    start();
  };
  const ACC_KEY = "hx_accounts";
  const accs = () => {
    try {
      return JSON.parse(localStorage.getItem(ACC_KEY) || "[]");
    } catch (e) {
      return [];
    }
  };
  const putAccs = (a) => {
    try {
      localStorage.setItem(ACC_KEY, JSON.stringify(a));
    } catch (e) {
    }
  };
  function keepAcc(session, extra) {
    if (!session || !session.user) return;
    const a = accs();
    let x = a.find((y) => y.id == session.user.id);
    if (!x) {
      x = { id: session.user.id };
      a.push(x);
    }
    x.email = session.user.email || x.email;
    x.at = session.access_token;
    x.rt = session.refresh_token;
    if (extra) Object.assign(x, extra);
    putAccs(a);
  }
  sb.auth.onAuthStateChange((ev, session) => {
    if (session && (ev == "SIGNED_IN" || ev == "TOKEN_REFRESHED")) keepAcc(session);
  });
  function drawAccs() {
    const a = accs(), box = $("#accs");
    if (!a.length) {
      box.innerHTML = "";
      $("#af").hidden = false;
      return;
    }
    box.innerHTML = '<h3 style="text-align:center;margin:8px 0">\u{1F4F1} Comptes sur ce t\xE9l\xE9phone</h3><p class="t" style="text-align:center">Touchez un compte pour vous connecter sans mot de passe.</p>' + a.map((x) => `<div class="r sp acc" data-id="${x.id}">${av(x.avatar, "")}<span style="flex:1;min-width:0"><b>${esc(x.name || x.email || "")}</b><br><span class="t">${esc(x.email || "")}</span></span><button class="g" data-del="${x.id}">\u2715</button></div>`).join("") + '<p style="text-align:center"><button class="g" id="accN">\u2795 Utiliser un autre compte</button></p>';
    $("#af").hidden = true;
    box.querySelectorAll(".acc").forEach((e) => e.onclick = () => switchTo(e.dataset.id));
    box.querySelectorAll("[data-del]").forEach((e) => e.onclick = (ev) => {
      ev.stopPropagation();
      if (confirm(T("Retirer ce compte de ce t\xE9l\xE9phone ?"))) {
        putAccs(accs().filter((y) => y.id != e.dataset.del));
        drawAccs();
      }
    });
    $("#accN").onclick = () => {
      $("#af").hidden = false;
      $("#accN").parentNode.hidden = true;
    };
  }
  async function switchTo(id) {
    const x = accs().find((y) => y.id == id);
    if (!x) return;
    const { error } = await sb.auth.setSession({ access_token: x.at, refresh_token: x.rt });
    if (error) {
      alert(T("Session expir\xE9e : reconnectez-vous avec votre mot de passe."));
      $("#af").hidden = false;
      $("#em").value = x.email || "";
      return;
    }
    start();
  }
  $$(".ver").forEach((e) => e.innerHTML = "<div>Application d\xE9velopp\xE9e par les Jeunes Courageux HkIL</div><div><span>Version</span> " + APP_VERSION + "</div>");
  $("#out").onclick = async () => {
    try {
      const { data } = await sb.auth.getSession();
      keepAcc(data.session, { name: P.name, avatar: P.avatar });
    } catch (e) {
    }
    try {
      sb.auth.stopAutoRefresh();
    } catch (e) {
    }
    Object.keys(localStorage).filter((k) => /^sb-.*auth-token/.test(k)).forEach((k) => localStorage.removeItem(k));
    location.reload();
  };
  const VIEWS = ["news", "feed", "vid", "dm", "me", "fr", "sg"];
  function go(v) {
    $$("nav button").forEach((x) => x.classList.toggle("on", x.dataset.v == v));
    VIEWS.forEach((x) => $("#v-" + x).hidden = x != v);
    if (v == "dm") {
      $("#dml").hidden = false;
      $("#dmc").hidden = true;
      peer = null;
      people();
      badge("bd", 0);
    }
    if (v == "me") drawMe();
    if (v == "fr") friends();
    if (v == "sg") drawSg();
    if (v == "vid") loadVideos();
    if (v == "feed") loadPosts();
  }
  $$("nav button").forEach((b) => b.onclick = () => go(b.dataset.v));
  async function start() {
    await loadGeo();
    geoSel("f7", "f8");
    let session = null;
    try {
      session = (await sb.auth.getSession()).data.session;
    } catch (e) {
      window.onerror("Session : " + e.message);
    }
    $("#boot").hidden = true;
    if (!session) {
      drawAccs();
      $("#auth").hidden = false;
      return;
    }
    me = session.user;
    keepAcc(session);
    $("#auth").hidden = true;
    $("#app").hidden = false;
    let { data: p } = await sb.from("profiles").select("*").eq("id", me.id).single();
    P = p || {};
    keepAcc(session, { name: P.name, avatar: P.avatar });
    const a = localStorage.getItem("hx_av");
    if (a && p) {
      try {
        const u = await up("avatars", await (await fetch(a)).blob(), "jpg");
        await sb.from("profiles").update({ avatar: u }).eq("id", me.id);
        P.avatar = u;
        localStorage.removeItem("hx_av");
      } catch (e) {
      }
    }
    st = __spreadValues({ msg: true, ami: true, com: true, anniv: true, vid: true }, P.settings || {});
    $("#who").textContent = P.name || "";
    chips();
    loadNews("Monde");
    await loadFriends();
    refreshBadge();
    loadCfg();
    birthdays();
    loadPosts(true);
    if (!window.__poll) {
      window.__poll = setInterval(() => {
        if (document.hidden || !me) return;
        if (!$("#v-feed").hidden) loadPosts();
        if (!$("#v-vid").hidden) loadVideos();
        if (GV && !$("#gv").hidden) loadG();
      }, 5e3);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && me) {
          loadPosts();
          if (!$("#v-vid").hidden) loadVideos();
        }
      });
    }
    sb.channel("hx").on("postgres_changes", { event: "*", schema: "public", table: "posts" }, (m) => {
      if (m.eventType == "INSERT" && m.new.video && m.new.user_id != me.id) note("vid", "\u{1F3AC} Nouvelle vid\xE9o");
      loadPosts();
      if (!$("#v-vid").hidden) loadVideos();
    }).on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `receiver=eq.${me.id}` }, (m) => {
      if (peer == m.new.sender && !$("#v-dm").hidden) {
        READ[peer] = Date.now();
        loadDm();
      } else {
        note("msg", "\u{1F4AC} Nouveau message");
        badge("bd", 1);
        if (!$("#v-dm").hidden) people();
      }
    }).on("postgres_changes", { event: "INSERT", schema: "public", table: "friends", filter: `b=eq.${me.id}` }, async () => {
      await loadFriends();
      refreshBadge();
      note("ami", "\u{1F44B} Nouvelle invitation d'ami");
      if (!$("#v-fr").hidden) friends();
    }).on("postgres_changes", { event: "UPDATE", schema: "public", table: "friends", filter: `a=eq.${me.id}` }, async (m) => {
      await loadFriends();
      const n = (PROF[m.new.b] || {}).name || "Quelqu'un";
      note("ami", m.new.status == "accepted" ? "\u2705 " + n + " a accept\xE9 votre invitation" : "\u274C " + n + " a refus\xE9 votre invitation");
      if (!$("#v-fr").hidden) friends();
    }).on("postgres_changes", { event: "INSERT", schema: "public", table: "comments" }, (m) => {
      if (mine.has(m.new.post_id) && m.new.user_id != me.id) note("com", "\u{1F4AC} Nouveau commentaire sur votre publication");
    }).on("postgres_changes", { event: "INSERT", schema: "public", table: "likes" }, (m) => {
      if (mine.has(m.new.post_id) && m.new.user_id != me.id) note("com", "\u{1F49C} Quelqu'un aime votre publication");
    }).subscribe();
    const pc = sb.channel("online", { config: { presence: { key: me.id } } });
    pc.on("presence", { event: "sync" }, () => {
      ONLINE = new Set(Object.keys(pc.presenceState()));
      ONLINE.delete(me.id);
      if (!$("#v-dm").hidden) {
        if (peer) chatHdr();
        else drawChats();
      }
    }).subscribe(async (s) => {
      if (s === "SUBSCRIBED") await pc.track({ at: Date.now() });
    });
  }
  const REG = {
    "Monde": ["https://www.france24.com/fr/rss", "https://feeds.bbci.co.uk/news/world/rss.xml", "https://www.aljazeera.com/xml/rss/all.xml", "https://rss.dw.com/xml/rss-fr-all", "https://news.un.org/feed/subscribe/fr/news/all/rss.xml", "https://www.lemonde.fr/international/rss_full.xml"],
    "Afrique": ["https://www.rfi.fr/fr/afrique/rss", "https://www.france24.com/fr/afrique/rss", "https://feeds.bbci.co.uk/afrique/rss.xml", "https://feeds.bbci.co.uk/news/world/africa/rss.xml", "https://www.lemonde.fr/afrique/rss_full.xml", "https://www.jeuneafrique.com/feed/", "https://www.radiookapi.net/feed"],
    "Europe": ["https://www.rfi.fr/fr/europe/rss", "https://www.france24.com/fr/europe/rss", "https://feeds.bbci.co.uk/news/world/europe/rss.xml", "https://www.lemonde.fr/europe/rss_full.xml"],
    "Am\u00e9riques": ["https://www.rfi.fr/fr/ameriques/rss", "https://www.france24.com/fr/ameriques/rss", "https://feeds.bbci.co.uk/news/world/latin_america/rss.xml", "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml"],
    "Asie-Pacifique": ["https://www.rfi.fr/fr/asie-pacifique/rss", "https://www.france24.com/fr/asie-pacifique/rss", "https://feeds.bbci.co.uk/news/world/asia/rss.xml"],
    "Moyen-Orient": ["https://www.rfi.fr/fr/moyen-orient/rss", "https://www.france24.com/fr/moyen-orient/rss", "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml", "https://www.aljazeera.com/xml/rss/all.xml"]
  };
  const TOPICS = [["", "\u00c0 la une"], ["WORLD", "Monde"], ["BUSINESS", "\u00c9conomie"], ["SPORTS", "Sport"], ["HEALTH", "Sant\u00e9"], ["SCIENCE", "Science"], ["TECHNOLOGY", "Technologie"], ["ENTERTAINMENT", "Culture"]];
  const HL = { fr: ["fr", "fr"], en: ["en", "en"], es: ["es-419", "es-419"], pt: ["pt-BR", "pt-419"], ar: ["ar", "ar"], sw: ["sw", "sw"] };
  const LOCAL = { CD: ["https://www.radiookapi.net/feed", "https://actualite.cd/feed", "https://7sur7.cd/feed", "https://www.politico.cd/feed"] };
  const gUrl = (iso, topic, lang) => {
    const h = HL[lang] || HL.en;
    return "https://news.google.com/rss" + (topic ? "/headlines/section/topic/" + topic : "") + "?hl=" + h[0] + "&gl=" + iso + "&ceid=" + iso + ":" + h[1];
  };
  const NEWS = { k: "Monde", iso: localStorage.getItem("hx_nc") || "", topic: "", n: 20 };
  const tmo = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error("t")), ms))]);
  async function viaJson(u) {
    const j = await tmo(fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(u)).then((r) => r.json()), 9e3);
    if (j.status != "ok" || !j.items || !j.items.length) return [];
    return j.items.map((x) => ({ t: x.title, l: x.link, d: x.pubDate, i: x.thumbnail || x.enclosure && x.enclosure.link || "", s: j.feed && j.feed.title || "" }));
  }
  async function viaProxy(u) {
    const x = await tmo(fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(u)).then((r) => r.text()), 9e3);
    const d = new DOMParser().parseFromString(x, "text/xml"), src = (d.querySelector("channel > title") || {}).textContent || "";
    return [...d.querySelectorAll("item")].slice(0, 60).map((it) => {
      const g = (n) => (it.getElementsByTagName(n)[0] || {}).textContent || "", m = it.getElementsByTagName("media:content")[0] || it.getElementsByTagName("media:thumbnail")[0] || it.getElementsByTagName("enclosure")[0], im = (g("description").match(/<img[^>]+src="([^"]+)"/) || [])[1];
      return { t: g("title"), l: g("link"), d: g("pubDate"), i: m && m.getAttribute("url") || im || "", s: g("source") || src };
    });
  }
  async function feed(u, google) {
    const order = google ? [viaProxy, viaJson] : [viaJson, viaProxy];
    for (const f of order) {
      try {
        const r = await f(u);
        if (r.length) return r;
      } catch (e) {
      }
    }
    return [];
  }
  function chips() {
    $("#chips").innerHTML = [...Object.keys(REG), "\ud83d\udccd Pays"].map((k) => `<button class="${k == NEWS.k ? "on" : ""}" data-k="${k}">${k}</button>`).join("");
    $$("#chips button").forEach((b) => b.onclick = () => {
      NEWS.k = b.dataset.k;
      NEWS.n = 20;
      chips();
      loadNews();
    });
  }
  function ctryUI() {
    const box = $("#ncb"), on = NEWS.k == "\ud83d\udccd Pays";
    box.hidden = !on;
    if (!on) return;
    if (!NEWS.iso) NEWS.iso = P.details && P.details.iso || geo && (geo.c.find(([i, n]) => cname(i, n) == P.country) || [])[0] || "CD";
    const sel = $("#nc");
    if (!sel.options.length) {
      sel.innerHTML = (geo ? geo.c : [["CD", "RD Congo"], ["FR", "France"], ["US", "United States"]]).map(([i, n]) => [i, cname(i, n)]).sort((a, b) => a[1].localeCompare(b[1], LANG)).map(([i, n]) => `<option value="${i}">${esc(n)}</option>`).join("");
      sel.onchange = () => {
        NEWS.iso = sel.value;
        try {
          localStorage.setItem("hx_nc", NEWS.iso);
        } catch (e) {
        }
        NEWS.n = 20;
        loadNews();
      };
    }
    sel.value = NEWS.iso;
    $("#nt").innerHTML = TOPICS.map(([c, l]) => `<button class="${c == NEWS.topic ? "on" : ""}" data-t="${c}">${l}</button>`).join("");
    $$("#nt button").forEach((b) => b.onclick = () => {
      NEWS.topic = b.dataset.t;
      NEWS.n = 20;
      loadNews();
    });
  }
  async function loadNews(c) {
    if (c) NEWS.k = c;
    ctryUI();
    const n = $("#news"), ctry = NEWS.k == "\ud83d\udccd Pays";
    const urls = ctry ? [gUrl(NEWS.iso, NEWS.topic, LANG), ...NEWS.topic ? [] : LOCAL[NEWS.iso] || []] : REG[NEWS.k];
    const key = "hx_n2_" + (ctry ? NEWS.iso + NEWS.topic + LANG : NEWS.k);
    let it;
    try {
      const s2 = JSON.parse(sessionStorage.getItem(key) || "null");
      if (s2 && Date.now() - s2.t < 6e5) it = s2.i;
    } catch (e) {
    }
    if (!it) {
      n.innerHTML = '<p class="t" style="text-align:center">Chargement\u2026</p>';
      let all = (await Promise.all(urls.map((u) => feed(u, u.includes("news.google"))))).flat();
      if (ctry && !all.length && LANG != "en") all = await feed(gUrl(NEWS.iso, NEWS.topic, "en"), true);
      const seen = new Set();
      it = all.filter((x) => {
        const k = (x.t || "").toLowerCase().slice(0, 60);
        return x.t && x.l && !seen.has(k) && seen.add(k);
      }).sort((a, b) => (Date.parse(b.d) || 0) - (Date.parse(a.d) || 0)).slice(0, 150);
      try {
        sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), i: it }));
      } catch (e) {
      }
    }
    if (!it.length) return n.innerHTML = '<p class="t" style="text-align:center">Actualit\u00e9s indisponibles.</p>';
    n.innerHTML = it.slice(0, NEWS.n).map((x, i) => `<div class="c">${x.i ? `<img class="p" style="margin:0 0 8px" loading="lazy" src="${esc(x.i)}" onerror="this.remove()">` : ""}<b>${esc(x.t)}</b><div class="t">${esc(x.s || "")}${Date.parse(x.d) ? " \u00b7 " + new Date(Date.parse(x.d)).toLocaleDateString(LANG) : ""}</div><div class="r"><a href="${esc(x.l)}" target="_blank" rel="noopener" style="color:var(--bl)">Lire l'article</a><button class="g" data-s="${i}">\u2197 Partager</button></div></div>`).join("") + (it.length > NEWS.n ? '<div class="r" style="justify-content:center"><button class="g" id="nmore">Voir plus</button></div>' : "");
    n.querySelectorAll("[data-s]").forEach((b) => b.onclick = async () => {
      const x = it[b.dataset.s];
      await sb.from("posts").insert({ body: x.t + "\n" + x.l, activity: "\ud83d\udcf0 Actualit\u00e9", image: x.i || null });
      b.textContent = "\u2714 Partag\u00e9";
    });
    if ($("#nmore")) $("#nmore").onclick = () => {
      NEWS.n += 20;
      loadNews();
    };
  }
  $("#ph").onchange = async (e) => {
    const f = e.target.files[0];
    if (f) {
      img = await small(f, 900);
      $("#pv").textContent = "Photo pr\xEAte \u2714";
    }
  };
  $("#mic").onclick = async () => {
    if (rec) {
      rec.stop();
      return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = [];
      rec = new MediaRecorder(s);
      rec.ondataavailable = (e) => ch.push(e.data);
      rec.onstop = () => {
        aud = new Blob(ch, { type: "audio/webm" });
        s.getTracks().forEach((t) => t.stop());
        rec = null;
        $("#mic").textContent = "\u{1F3A4} Vocal \u2714";
      };
      rec.start();
      $("#mic").textContent = "\u23F9 Stop";
    } catch (e) {
      alert("Micro non autoris\xE9.");
    }
  };
  $("#pub").onclick = async () => {
    const body = $("#tx").value.trim();
    if (!body && !img && !aud) return;
    $("#pub").disabled = true;
    try {
      const r = await sb.from("posts").insert({ body, activity: $("#act").value || null, image: img ? await up("media", img, "jpg", "image/jpeg") : null, audio: aud ? await up("media", aud, "webm", "audio/webm") : null });
      if (r.error) throw r.error;
      $("#tx").value = "";
      img = aud = null;
      $("#pv").textContent = "";
      $("#mic").textContent = "\u{1F3A4} Vocal";
      await loadPosts(true);
    } catch (e) {
      alert("\xC9chec : " + (e.message || e));
    }
    $("#pub").disabled = false;
  };
  const SEL = "*,profiles(name,avatar),likes(user_id),comments(count)";
  function card(p) {
    var _a;
    p.likes = p.likes || [];
    p.comments = p.comments || [];
    const my = p.likes.find((l) => l.user_id == me.id), nL = p.likes.filter((l) => (l.kind || "like") == "like").length, nH = p.likes.filter((l) => l.kind == "love").length, pr = p.profiles || {};
    return `<div class="c"><div>${av(pr.avatar, p.user_id)}<b data-u="${p.user_id}" style="cursor:pointer">${esc(pr.name)}</b> <span class="t">${new Date(p.created_at).toLocaleString(LANG)}</span></div>${p.activity ? `<div class="t" style="margin-top:4px">${esc(p.activity)}</div>` : ""}${p.body ? `<div style="white-space:pre-wrap;margin-top:6px">${esc(p.body)}</div>` : ""}${p.image ? `<img class="p" loading="lazy" src="${esc(p.image)}">` : ""}${p.video ? `<video class="p" src="${esc(p.video)}#t=0.1" controls playsinline loop muted preload="metadata"></video>` : ""}${p.audio ? `<audio controls src="${esc(p.audio)}" style="width:100%;margin-top:8px"></audio>` : ""}<div class="r"><div id="c${p.id}" style="width:100%"></div><button class="g${my && (my.kind || "like") == "like" ? " on" : ""}" data-rx="${p.id}" data-k="like">\u{1F44D} ${nL}</button><button class="g${my && my.kind == "love" ? " on" : ""}" data-rx="${p.id}" data-k="love">\u2764\uFE0F ${nH}</button><button class="g" data-c="${p.id}">\u{1F4AC} ${((_a = p.comments[0]) == null ? void 0 : _a.count) || 0}</button>${p.image || p.video ? `<button class="g" data-dl="${esc(p.video || p.image)}">\u2B07\uFE0F Télécharger</button>` : ""}<button class="g" data-r="${p.id}">\u{1F6A9}</button>${p.user_id == me.id ? `<button class="g" data-d="${p.id}">\u{1F5D1}\uFE0F</button>` : ""}</div></div>`;
  }
  function wire(box, reload) {
    box.querySelectorAll("[data-rx]").forEach((b) => b.onclick = async () => {
      const id = b.dataset.rx, k = b.dataset.k, had = box.querySelector(`[data-rx="${id}"].on`);
      let r;
      if (b.classList.contains("on")) r = await sb.from("likes").delete().match({ post_id: id, user_id: me.id });
      else if (had) r = await sb.from("likes").update({ kind: k }).match({ post_id: id, user_id: me.id });
      else r = await sb.from("likes").insert({ post_id: id, kind: k });
      ckE(r);
      reload(true);
    });
    box.querySelectorAll("[data-dl]").forEach((b) => b.onclick = () => dl(b.dataset.dl));
    box.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => confirm("Supprimer ?") && sb.from("posts").delete().eq("id", b.dataset.d).then(reload));
    box.querySelectorAll("[data-r]").forEach((b) => b.onclick = async () => {
      const r = prompt("Motif du signalement ?");
      if (r) {
        await sb.from("reports").insert({ post_id: b.dataset.r, reason: r });
        alert("Merci, signalement envoy\xE9.");
      }
    });
    box.querySelectorAll("[data-u]").forEach((b) => b.onclick = () => openProfile(b.dataset.u));
    box.querySelectorAll("[data-c]").forEach((b) => b.onclick = async () => {
      const bx = $("#c" + b.dataset.c);
      if (bx.innerHTML) {
        bx.innerHTML = "";
        return;
      }
      const { data } = await sb.from("comments").select("*,profiles(name)").eq("post_id", b.dataset.c).order("created_at");
      bx.innerHTML = (data || []).map((c) => {
        var _a;
        return `<div class="t" style="margin-top:6px"><b>${esc((_a = c.profiles) == null ? void 0 : _a.name)}</b> ${esc(c.body)}</div>`;
      }).join("") + `<div class="r"><input style="flex:1;width:auto" placeholder="Votre commentaire\u2026"><button>OK</button></div>`;
      bx.querySelector("button").onclick = async () => {
        const v = bx.querySelector("input").value.trim();
        if (v) {
          await sb.from("comments").insert({ post_id: b.dataset.c, body: v });
          reload();
        }
      };
    });
  }
  let POSTSIG = "", VIDSIG = "";
  const sigOf = (rows) => rows.map((p) => p.id + ":" + (p.likes || []).map((l) => l.user_id + (l.kind || "")).join(",") + ":" + (p.comments && p.comments[0] && p.comments[0].count || 0)).join("|");
  let FEEDN = 20, VIDN = 20;
  async function fetchPosts(n, onlyVideo) {
    let q = sb.from("posts").select("*").order("created_at", { ascending: false }).limit(n);
    if (onlyVideo) q = q.not("video", "is", null);
    const { data, error } = await q;
    if (error) return { error };
    const rows = data || [];
    if (!rows.length) return { rows };
    const ids = rows.map((p) => p.id), uids = [...new Set(rows.map((p) => p.user_id))];
    const [lk, cm, pr] = await Promise.all([sb.from("likes").select("*").in("post_id", ids), sb.from("comments").select("post_id").in("post_id", ids), sb.from("profiles").select("id,name,avatar,country,city").in("id", uids)]);
    (pr.data || []).forEach((p) => PROF[p.id] = Object.assign(PROF[p.id] || {}, p));
    rows.forEach((p) => {
      p.likes = (lk.data || []).filter((x) => x.post_id == p.id);
      p.comments = [{ count: (cm.data || []).filter((x) => x.post_id == p.id).length }];
      p.profiles = PROF[p.user_id] || {};
    });
    return { rows };
  }
  async function loadPosts(force) {
    const { rows, error } = await fetchPosts(FEEDN, false), box = $("#posts");
    if (error) {
      if (!box.innerHTML) box.innerHTML = '<p class="t" style="text-align:center">Chargement impossible : ' + esc(error.message) + "</p>";
      return;
    }
    rows.forEach((p) => {
      if (p.user_id == me.id) mine.add(p.id);
    });
    const sg = sigOf(rows) + FEEDN;
    if (force !== true && sg === POSTSIG && box.innerHTML) return;
    POSTSIG = sg;
    box.innerHTML = rows.map(card).join("") || '<p class="t" style="text-align:center">Aucune publication. Soyez le premier !</p>';
    if (rows.length >= FEEDN) box.insertAdjacentHTML("beforeend", '<div class="r" style="justify-content:center"><button class="g" id="fmore">Voir plus</button></div>');
    if ($("#fmore")) $("#fmore").onclick = () => {
      FEEDN += 20;
      loadPosts(true);
    };
    wire(box, loadPosts);
  }
  let io = null;
  async function loadVideos(force) {
    const { rows, error } = await fetchPosts(VIDN, true), box = $("#vids");
    if (error) {
      if (!box.innerHTML) box.innerHTML = '<p class="t" style="text-align:center">Chargement impossible : ' + esc(error.message) + "</p>";
      return;
    }
    rows.forEach((p) => {
      if (p.user_id == me.id) mine.add(p.id);
    });
    const sg = sigOf(rows) + VIDN;
    if (force !== true && sg === VIDSIG && box.innerHTML) return;
    VIDSIG = sg;
    box.innerHTML = rows.map(card).join("") || '<p class="t" style="text-align:center">Aucune vid\u00e9o pour le moment.</p>';
    if (rows.length >= VIDN) box.insertAdjacentHTML("beforeend", '<div class="r" style="justify-content:center"><button class="g" id="vmore">Voir plus</button></div>');
    if ($("#vmore")) $("#vmore").onclick = () => {
      VIDN += 20;
      loadVideos(true);
    };
    wire(box, loadVideos);
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {
      });
      else v.pause();
    }), { threshold: 0.6 });
    $$("#vids video").forEach((v) => io.observe(v));
  }
  $("#vf").onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    const st = (t) => $("#vst").textContent = t;
    if (f.size > 50 * 1048576) return alert("Vid\xE9o trop lourde (50 Mo maximum). Choisissez une vid\xE9o plus courte.");
    st("Lecture de la vid\xE9o\u2026");
    const d = await new Promise((r) => {
      let done = 0;
      const fin = (x) => {
        if (!done) {
          done = 1;
          r(x);
        }
      };
      const v = document.createElement("video");
      v.preload = "metadata";
      v.onloadedmetadata = () => fin(v.duration);
      v.onerror = () => fin(0);
      setTimeout(() => fin(0), 4e3);
      v.src = URL.createObjectURL(f);
    });
    if (d > 61) {
      st("");
      return alert("Vid\xE9o trop longue (60 secondes maximum).");
    }
    st("Envoi en cours\u2026 (patientez, cela peut prendre une minute)");
    try {
      const ext = ((f.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4"), MT = { mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm", mov: "video/quicktime", "3gp": "video/3gpp", mkv: "video/x-matroska" };
      const u = await up("media", f, ext, f.type || MT[ext] || "video/mp4");
      const r = await sb.from("posts").insert({ body: $("#vc").value.trim(), video: u, activity: "\u{1F3AC} Vid\xE9o" });
      if (r.error) throw r.error;
      $("#vc").value = "";
      st("\u2705 Vid\xE9o publi\xE9e");
      setTimeout(() => st(""), 3e3);
      await loadVideos(true);
      loadPosts(true);
    } catch (x) {
      st("");
      alert("\xC9chec de l'envoi : " + (x.message || x));
    }
  };
  async function loadFriends() {
    const { data: f } = await sb.from("friends").select("*");
    FR = f || [];
    const ids = [...new Set(FR.map((x) => x.a == me.id ? x.b : x.a))];
    if (!ids.length) {
      FP = [];
      return;
    }
    const { data } = await sb.from("profiles").select("id,name,avatar,bday,country,city").in("id", ids);
    (data || []).forEach((p) => PROF[p.id] = p);
    FP = FR.filter((x) => x.status == "accepted").map((x) => PROF[x.a == me.id ? x.b : x.a]).filter(Boolean);
  }
  const rel = (id) => FR.find((x) => x.a == id || x.b == id);
  const ckE = (r) => {
    if (r && r.error) {
      alert("Erreur : " + r.error.message);
      return false;
    }
    return true;
  };
  function refreshBadge() {
    badge("bf", FR.filter((x) => x.b == me.id && x.status == "pending").length, 1);
  }
  async function invite(id) {
    if (!ckE(await sb.from("friends").insert({ b: id }))) return false;
    await loadFriends();
    refreshBadge();
    return true;
  }
  async function respond(id, s) {
    if (ckE(await sb.from("friends").update({ status: s }).match({ a: id, b: me.id }))) {
      await loadFriends();
      refreshBadge();
    }
  }
  async function friends() {
    await loadFriends();
    refreshBadge();
    const R = FR.filter((x) => x.b == me.id && x.status == "pending"), S = FR.filter((x) => x.a == me.id);
    $("#ftabs").innerHTML = [["amis", T("Amis") + " (" + FP.length + ")"], ["recues", T("Re\xE7ues") + " (" + R.length + ")"], ["envoyees", T("Envoy\xE9es") + " (" + S.length + ")"], ["decouvrir", "D\xE9couvrir"]].map(([k, t]) => `<button class="${k == FT ? "on" : ""}" data-t="${k}">${t}</button>`).join("");
    $$("#ftabs button").forEach((b2) => b2.onclick = () => {
      FT = b2.dataset.t;
      friends();
    });
    $("#fs").hidden = FT != "decouvrir";
    const row = (p, sub, act) => `<div class="r sp">${av(p.avatar, p.id)}<span style="flex:1;min-width:0"><b>${esc(p.name)}</b><br><span class="t">${sub}</span></span>${act}</div>`, none = (t) => `<p class="t">${t}</p>`;
    let h = "";
    if (FT == "amis") h = FP.map((p) => row(p, "\u2705 Ami \xB7 " + esc(p.country || ""), `<button data-m="${p.id}">\u{1F4AC}</button><button class="g" data-del="${p.id}">Retirer</button>`)).join("") || none("Aucun ami pour le moment. Invitez des membres dans \xAB D\xE9couvrir \xBB.");
    else if (FT == "recues") h = R.map((x) => row(PROF[x.a] || { id: x.a, name: "Membre" }, "\u{1F44B} Vous invite", `<button data-k="${x.a}">Accepter</button><button class="g" data-x="${x.a}">Refuser</button>`)).join("") || none("Aucune invitation re\xE7ue.");
    else if (FT == "envoyees") h = S.map((x) => {
      const l = x.status == "pending" ? "\u23F3 En attente de confirmation" : x.status == "accepted" ? "\u2705 Invitation accept\xE9e" : "\u274C Invitation refus\xE9e";
      return row(PROF[x.b] || { id: x.b, name: "Membre" }, l, x.status == "refused" ? `<button class="g" data-re="${x.b}">R\xE9inviter</button>` : `<button class="g" data-m="${x.b}">\u{1F4AC}</button>`);
    }).join("") || none("Aucune invitation envoy\xE9e.");
    else {
      const q = ($("#fs").value || "").trim().replace(/[,%()]/g, "");
      let qq = sb.from("profiles").select("id,name,country,avatar").neq("id", me.id);
      if (q) qq = qq.or(`name.ilike.%${q}%,country.ilike.%${q}%,city.ilike.%${q}%`);
      const { data: u } = await qq.order("name").limit(60);
      h = (u || []).filter((p) => !rel(p.id)).map((p) => row(p, esc(p.country || ""), `<button data-a="${p.id}">Inviter</button><button class="g" data-m="${p.id}">\u{1F4AC}</button>`)).join("") || none("Aucun membre \xE0 inviter pour le moment.");
    }
    const b = $("#fr");
    b.innerHTML = h;
    b.querySelectorAll("[data-a]").forEach((e) => e.onclick = async () => {
      if (await invite(e.dataset.a)) friends();
    });
    b.querySelectorAll("[data-k]").forEach((e) => e.onclick = async () => {
      await respond(e.dataset.k, "accepted");
      friends();
    });
    b.querySelectorAll("[data-x]").forEach((e) => e.onclick = async () => {
      await respond(e.dataset.x, "refused");
      friends();
    });
    b.querySelectorAll("[data-re]").forEach((e) => e.onclick = async () => {
      await sb.from("friends").delete().match({ a: me.id, b: e.dataset.re });
      if (await invite(e.dataset.re)) friends();
    });
    b.querySelectorAll("[data-del]").forEach((e) => e.onclick = async () => {
      if (confirm("Retirer cet ami ?")) {
        const i = e.dataset.del;
        await sb.from("friends").delete().or(`and(a.eq.${me.id},b.eq.${i}),and(a.eq.${i},b.eq.${me.id})`);
        friends();
      }
    });
    b.querySelectorAll("[data-m]").forEach((e) => e.onclick = () => {
      go("dm");
      openChat(e.dataset.m);
    });
    b.querySelectorAll("[data-u]").forEach((e) => e.onclick = () => openProfile(e.dataset.u));
  }
  $("#hf").onclick = () => go("fr");
  $("#gofr").onclick = () => go("fr");
  $("#invc").onclick = () => inviteContacts();
  async function loadCfg() {
    try {
      const { data } = await sb.from("app_config").select("*").eq("key", "invite_link").maybeSingle();
      LINK = data && data.value || "";
    } catch (e) {
    }
  }
  async function inviteContacts() {
    const txt = INV[LANG] + (LINK || "");
    try {
      const S = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Share;
      if (S) {
        await S.share({ title: "Rejoins-moi sur Hexa", text: txt, dialogTitle: "Inviter mes contacts" });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: "Hexa", text: txt });
        return;
      }
    } catch (e) {
      if (/cancel|abort|dismiss/i.test(String(e && (e.message || e.name)))) return;
    }
    location.href = "sms:?&body=" + encodeURIComponent(txt);
  }
  let ft;
  $("#fs").oninput = () => {
    clearTimeout(ft);
    ft = setTimeout(friends, 350);
  };
  async function people() {
    const { data } = await sb.from("messages").select("sender,receiver,body,audio,created_at").or(`sender.eq.${me.id},receiver.eq.${me.id}`).order("created_at", { ascending: false }).limit(300);
    LAST = {};
    (data || []).forEach((m) => {
      const o = m.sender == me.id ? m.receiver : m.sender;
      if (!LAST[o]) LAST[o] = m;
    });
    const miss = Object.keys(LAST).filter((i) => !PROF[i]);
    if (miss.length) {
      const { data: p } = await sb.from("profiles").select("id,name,avatar,bday,country,city").in("id", miss);
      (p || []).forEach((x) => PROF[x.id] = x);
    }
    drawChats();
  }
  const hhmm = (t) => {
    const d = new Date(t), n = /* @__PURE__ */ new Date();
    return d.toDateString() == n.toDateString() ? d.toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString(LANG, { day: "2-digit", month: "2-digit" });
  };
  async function drawChats() {
    const q = ($("#dmq").value || "").trim().replace(/[,%()]/g, "").toLowerCase(), has = (f) => f && (f.name || "").toLowerCase().includes(q), F = FP.filter(has), ids = [.../* @__PURE__ */ new Set([...FP.map((f) => f.id), ...Object.keys(LAST)])].map((i) => PROF[i]).filter(has);
    $("#stories").innerHTML = [...F].sort((x, y) => ONLINE.has(y.id) - ONLINE.has(x.id)).map((f) => `<div class="st" data-o="${f.id}"><img src="${esc(f.avatar || AV)}">${ONLINE.has(f.id) ? '<span class="dot"></span>' : ""}<div>${esc((f.name || "").split(" ")[0])}</div></div>`).join("") || `<p class="t">Aucun ami pour le moment : touchez \u{1F465} en haut pour inviter des membres, ou cherchez un nom ci-dessus pour \xE9crire \xE0 quelqu'un.</p>`;
    let h = ids.sort((x, y) => {
      var _a, _b;
      return new Date(((_a = LAST[y.id]) == null ? void 0 : _a.created_at) || 0) - new Date(((_b = LAST[x.id]) == null ? void 0 : _b.created_at) || 0);
    }).map((f) => {
      const m = LAST[f.id], r = rel(f.id), un = m && m.sender == f.id && new Date(m.created_at) > (READ[f.id] || 0), pv = m ? (m.sender == me.id ? "Vous : " : "") + (m.body || "\u{1F3A4} Message vocal") : "Dites bonjour \u{1F44B}", tag = r && r.status == "accepted" ? "" : ' <span class="tag">pas encore ami</span>';
      return `<div class="cr ${un ? "un" : ""}" data-o="${f.id}"><div style="position:relative">${av(f.avatar, "", "av big2")}${ONLINE.has(f.id) ? '<span class="dot"></span>' : ""}</div><div style="flex:1;min-width:0"><div class="nm">${esc(f.name)}${tag}</div><div class="pv t">${esc(pv)}</div></div>${m ? `<span class="t">${hhmm(m.created_at)}</span>` : ""}</div>`;
    }).join("");
    $("#chats").innerHTML = h;
    $$("#dml [data-o]").forEach((e) => e.onclick = () => openChat(e.dataset.o));
    if (q.length >= 2) {
      const { data: o } = await sb.from("profiles").select("id,name,avatar,country").neq("id", me.id).ilike("name", "%" + q + "%").limit(15);
      const L = (o || []).filter((p) => !ids.some((f) => f.id == p.id));
      L.forEach((p) => PROF[p.id] = PROF[p.id] || p);
      if (L.length && ($("#dmq").value || "").trim().toLowerCase() == q) {
        $("#chats").innerHTML = h + '<div class="t" style="padding:10px 0 2px">Autres membres</div>' + L.map((p) => `<div class="cr" data-o="${p.id}">${av(p.avatar, "", "av big2")}<div style="flex:1"><div class="nm">${esc(p.name)}</div><div class="pv t">${esc(p.country || "")}</div></div></div>`).join("");
        $$("#chats [data-o]").forEach((e) => e.onclick = () => openChat(e.dataset.o));
      }
    }
  }
  function chatHdr() {
    const f = PROF[peer];
    $("#dmh").innerHTML = f ? `${av(f.avatar, "")}<b>${esc(f.name)}</b> <span class="t">${ONLINE.has(peer) ? "\u{1F7E2} En ligne" : "Hors ligne"}</span>` : "";
  }
  function dmRel() {
    const r = rel(peer), b = $("#dmr");
    let h = "";
    if (!r) h = `<span class="t">Votre premier message enverra aussi une invitation d'ami (3 messages maximum avant acceptation).</span>`;
    else if (r.status == "pending" && r.a == me.id) h = '<span class="tag">\u23F3 Invitation en attente de confirmation</span>';
    else if (r.status == "refused" && r.a == me.id) h = '<span class="tag">\u274C Invitation refus\xE9e</span>';
    else if (r.status == "pending") h = '<div class="r sp"><span class="t">\u{1F44B} Cette personne vous invite.</span><span><button data-k>Accepter</button> <button class="g" data-x>Refuser</button></span></div>';
    b.innerHTML = h;
    const k = b.querySelector("[data-k]");
    if (k) {
      k.onclick = async () => {
        await respond(peer, "accepted");
        dmRel();
      };
      b.querySelector("[data-x]").onclick = async () => {
        await respond(peer, "refused");
        dmRel();
      };
    }
  }
  function openChat(id) {
    peer = id;
    $("#dml").hidden = true;
    $("#dmc").hidden = false;
    READ[id] = Date.now();
    try {
      localStorage.setItem("hx_read", JSON.stringify(READ));
    } catch (e) {
    }
    chatHdr();
    dmRel();
    loadDm();
  }
  $("#dmb").onclick = () => {
    peer = null;
    $("#dmc").hidden = true;
    $("#dml").hidden = false;
    people();
  };
  $("#dmq").oninput = drawChats;
  async function loadDm() {
    if (!peer) {
      $("#dm").innerHTML = "";
      return;
    }
    const { data } = await sb.from("messages").select("*").or(`and(sender.eq.${me.id},receiver.eq.${peer}),and(sender.eq.${peer},receiver.eq.${me.id})`).order("created_at").limit(100);
    $("#dm").innerHTML = (data || []).map((m) => `<div class="msg ${m.sender == me.id ? "me" : ""}">${esc(m.body)}${m.audio ? `<audio controls src="${esc(m.audio)}" style="width:100%"></audio>` : ""}</div>`).join("");
    $("#dm").scrollTop = 1e9;
  }
  async function send(o) {
    const r = await sb.from("messages").insert(__spreadValues({ receiver: peer }, o));
    if (r.error) {
      alert("Message refus\xE9 : " + (/policy|security/i.test(r.error.message) ? "3 messages maximum tant que l'invitation n'est pas accept\xE9e." : r.error.message));
      return;
    }
    if (!rel(peer)) await invite(peer);
    loadDm();
    dmRel();
  }
  $("#dms").onclick = async () => {
    const b = $("#dmt").value.trim();
    if (!b || !peer) return;
    $("#dmt").value = "";
    send({ body: b });
  };
  $("#dmic").onclick = async () => {
    if (drec) {
      drec.stop();
      return;
    }
    if (!peer) return alert("Choisissez un ami.");
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = [];
      drec = new MediaRecorder(s);
      drec.ondataavailable = (e) => ch.push(e.data);
      drec.onstop = async () => {
        s.getTracks().forEach((t) => t.stop());
        drec = null;
        $("#dmic").textContent = "\u{1F3A4}";
        try {
          send({ audio: await up("media", new Blob(ch, { type: "audio/webm" }), "webm") });
        } catch (e) {
          alert("\xC9chec : " + e.message);
        }
      };
      drec.start();
      $("#dmic").textContent = "\u23F9";
    } catch (e) {
      alert("Micro non autoris\xE9.");
    }
  };
  $("#fg").onclick = (e) => {
    e.preventDefault();
    $("#rs").hidden = !$("#rs").hidden;
    $("#rs_em").value = $("#em").value;
  };
  $("#rs_go").onclick = async () => {
    const m = $("#rs_er");
    m.style.color = "var(--rd)";
    m.textContent = "";
    const b = { email: $("#rs_em").value.trim(), naissance: $("#rs_dob").value, tel: $("#rs_tel").value.trim(), password: $("#rs_pw").value };
    if (!b.email || !b.naissance || !b.tel || b.password.length < 8) {
      m.textContent = "Remplissez tous les champs (mot de passe : 8 caract\xE8res min.).";
      return;
    }
    $("#rs_go").disabled = true;
    try {
      const r = await fetch(SUPABASE_URL + "/functions/v1/reset-password", { method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY }, body: JSON.stringify(b) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || j.message || "Service indisponible.");
      m.style.color = "var(--gr)";
      m.textContent = "Mot de passe chang\xE9 \u2714 Connectez-vous avec le nouveau.";
      $("#rs_pw").value = "";
    } catch (x) {
      m.textContent = x.message;
    }
    $("#rs_go").disabled = false;
  };
  function birthdays() {
    const t = mdNow();
    let h = "";
    if (P.bday === t) h += `<div class="c bn"><b>\u{1F382} Joyeux anniversaire ${esc((P.name || "").split(" ")[0])} !</b><div class="t">Toute la communaut\xE9 Hexa vous souhaite une merveilleuse journ\xE9e.</div></div>`;
    const bd = FP.filter((x) => x.bday === t);
    if (bd.length) h += `<div class="c bn"><b>\u{1F382} Anniversaire aujourd'hui</b>${bd.map((x) => `<div class="r sp">${av(x.avatar, x.id)}<span style="flex:1">${esc(x.name)}</span><button data-w="${x.id}">Souhaiter \u{1F389}</button></div>`).join("")}</div>`;
    $("#bday").innerHTML = h;
    $$("#bday [data-w]").forEach((b) => b.onclick = async () => {
      peer = b.dataset.w;
      await send({ body: "\u{1F382} Joyeux anniversaire ! \u{1F389}" });
      b.textContent = "\u2714 Envoy\xE9";
      b.disabled = true;
    });
    if (P.bday === t) note("anniv", "\u{1F382} Joyeux anniversaire !");
    else if (bd.length) note("anniv", "\u{1F382} Anniversaire aujourd'hui : " + bd.map((x) => x.name.split(" ")[0]).join(", "));
  }
  const LK = { fb: ["Facebook", (v) => /^http/.test(v) ? v : "https://facebook.com/" + v.replace(/^@/, "")], ig: ["Instagram", (v) => /^http/.test(v) ? v : "https://instagram.com/" + v.replace(/^@/, "")], wa: ["WhatsApp", (v) => "https://wa.me/" + v.replace(/\D/g, "")], tt: ["TikTok", (v) => /^http/.test(v) ? v : "https://tiktok.com/@" + v.replace(/^@/, "")], x: ["X", (v) => /^http/.test(v) ? v : "https://x.com/" + v.replace(/^@/, "")], yt: ["YouTube", (v) => /^http/.test(v) ? v : "https://youtube.com/@" + v.replace(/^@/, "")] };
  function pHTML(p) {
    const x = p.extra || {}, l = p.links || {}, line = (i, t) => t ? `<div style="margin-top:4px">${i} ${esc(t)}</div>` : "";
    const loc = [p.city, p.province || (p.details || {}).province, p.country].filter(Boolean).join(", ");
    return `<div class="r">${av(p.avatar, "", "av big")}<div style="flex:1"><h3 style="margin:0;font-size:20px">${esc(p.name)}</h3><div class="t">${esc(loc)}</div></div></div>${p.bio ? `<p style="white-space:pre-wrap">${esc(p.bio)}</p>` : ""}${line("\u{1F382}", p.bday ? "Anniversaire : " + mdFr(p.bday) : "")}${line("\u{1F4BC}", [x.job, x.work].filter(Boolean).join(" \xB7 "))}${line("\u{1F393}", x.school)}${line("\u{1F3E0}", [x.origin_province, x.origin_country].filter(Boolean).join(", ") && "Originaire de " + [x.origin_province, x.origin_country].filter(Boolean).join(", "))}${line("\u2764\uFE0F", x.rel)}${line("\u{1F5E3}\uFE0F", x.lang)}${line("\u2B50", x.int)}${x.web ? `<a class="lk" target="_blank" rel="noopener" href="${esc(/^http/.test(x.web) ? x.web : "https://" + x.web)}">\u{1F310} Site web</a>` : ""}<div>${Object.keys(LK).filter((k) => l[k]).map((k) => `<a class="lk" target="_blank" rel="noopener" href="${esc(LK[k][1](l[k]))}">${LK[k][0]}</a>`).join("")}</div>`;
  }
  async function openProfile(id) {
    if (id == me.id) {
      go("me");
      return;
    }
    const { data: p } = await sb.from("profiles").select("*").eq("id", id).single();
    if (!p) return;
    PROF[id] = PROF[id] || p;
    const { count } = await sb.from("posts").select("id", { count: "exact", head: true }).eq("user_id", id);
    const r = rel(id);
    let act = "";
    if (!r) act = '<button id="pfa">Inviter comme ami</button>';
    else if (r.status == "accepted") act = '<span class="tag">\u2705 Ami</span>';
    else if (r.status == "pending" && r.a == me.id) act = '<span class="tag">\u23F3 En attente de confirmation</span>';
    else if (r.status == "pending") act = '<button id="pfk">Accepter</button><button class="g" id="pfr">Refuser</button>';
    else if (r.a == me.id) act = '<span class="tag">\u274C Invitation refus\xE9e</span>';
    const pf = $("#pf");
    pf.hidden = false;
    pf.innerHTML = `<div class="c"><button class="g" id="pfx">\u2190 Retour</button>${pHTML(p)}<p class="t">${count || 0} publication(s)</p><div class="r">${act}<button id="pfm">\u{1F4AC} \xC9crire</button></div></div>`;
    pf.querySelector(".c").insertAdjacentHTML("beforeend", '<div id="pfh"></div>');
    loadHist(id, $("#pfh"));
    $("#pfx").onclick = () => pf.hidden = true;
    $("#pfm").onclick = () => {
      pf.hidden = true;
      go("dm");
      openChat(id);
    };
    if ($("#pfa")) $("#pfa").onclick = async () => {
      if (await invite(id)) openProfile(id);
    };
    if ($("#pfk")) $("#pfk").onclick = async () => {
      await respond(id, "accepted");
      openProfile(id);
    };
    if ($("#pfr")) $("#pfr").onclick = async () => {
      await respond(id, "refused");
      openProfile(id);
    };
  }

  let SGN = 20, sgT, HT = {};
  function zoom(src) {
    const d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:60;background:#000e;display:flex;align-items:center;justify-content:center";
    d.innerHTML = '<img src="' + esc(src) + '" style="max-width:100%;max-height:100%"><button id="zdl" style="position:absolute;bottom:24px;right:20px">\u2B07\uFE0F</button>';
    d.querySelector("#zdl").onclick = (e) => {
      e.stopPropagation();
      dl(src);
    };
    d.onclick = () => d.remove();
    document.body.appendChild(d);
  }
  async function loadHist(id, box) {
    box.innerHTML = '<h3 style="margin:14px 0 8px">\ud83d\udcda Historique</h3><p class="t">\u2026</p>';
    const { data } = await sb.from("posts").select("*").eq("user_id", id).order("created_at", { ascending: false }).limit(80);
    const L = data || [], I = L.filter((p) => p.image), V = L.filter((p) => p.video), tab = HT[id] || "all";
    const dt = (p) => new Date(p.created_at).toLocaleString();
    let h = '<h3 style="margin:14px 0 8px">' + T("\ud83d\udcda Historique") + '</h3><div class="chips" style="padding:0 0 8px">' + [["all", "Publications", L.length], ["img", "Photos", I.length], ["vid", "Vid\u00e9os", V.length]].map(([c, l, n]) => `<button class="${c == tab ? "on" : ""}" data-h="${c}">${T(l)} (${n})</button>`).join("") + "</div>";
    if (tab == "all") h += L.map((p) => `<div class="hc"><div class="t">${dt(p)}${p.activity ? " \u00b7 " + esc(p.activity) : ""}</div>${p.body ? `<div style="white-space:pre-wrap;margin-top:4px">${esc(p.body)}</div>` : ""}${p.image ? `<img class="p" loading="lazy" data-z="${esc(p.image)}" src="${esc(p.image)}">` : ""}${p.video ? `<video class="p" src="${esc(p.video)}#t=0.1" controls playsinline preload="metadata"></video>` : ""}${p.audio ? `<audio controls src="${esc(p.audio)}" style="width:100%;margin-top:6px"></audio>` : ""}</div>`).join("") || `<p class="t">${T("Aucune publication.")}</p>`;
    else if (tab == "img") h += I.length ? `<div class="gr">${I.map((p) => `<img loading="lazy" data-z="${esc(p.image)}" src="${esc(p.image)}">`).join("")}</div>` : `<p class="t">${T("Aucune photo.")}</p>`;
    else h += V.map((p) => `<div class="hc"><div class="t">${dt(p)}</div>${p.body ? `<div>${esc(p.body)}</div>` : ""}<video class="p" src="${esc(p.video)}#t=0.1" controls playsinline preload="metadata"></video></div>`).join("") || `<p class="t">${T("Aucune vid\u00e9o.")}</p>`;
    box.innerHTML = h;
    box.querySelectorAll("img.p[data-z], video.p").forEach((m) => m.insertAdjacentHTML("afterend", '<div><button class="g" data-dl="' + esc(m.dataset.z || (m.getAttribute("src") || "").split("#")[0]) + '">\u2B07\uFE0F Télécharger</button></div>'));
    box.querySelectorAll("[data-dl]").forEach((b) => b.onclick = () => dl(b.dataset.dl));
    box.querySelectorAll("[data-h]").forEach((b) => b.onclick = () => {
      HT[id] = b.dataset.h;
      loadHist(id, box);
    });
    box.querySelectorAll("[data-z]").forEach((i) => i.onclick = () => zoom(i.dataset.z));
  }
  async function drawSg(keep) {
    if (!keep) SGN = 20;
    await loadFriends();
    const q = ($("#sgq").value || "").trim().toLowerCase();
    const { data: u } = await sb.from("profiles").select("*").neq("id", me.id).limit(300);
    const A = (u || []).slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
    A.forEach((p) => PROF[p.id] = PROF[p.id] || p);
    const lc = (x) => String(x || "").toLowerCase();
    const sc = (p) => (p.city && lc(p.city) == lc(P.city) ? 3 : 0) + (p.province && p.province == P.province ? 2 : 0) + (p.country && p.country == P.country ? 1 : 0);
    const L = A.filter((p) => {
      const r = rel(p.id);
      return (!r || r.status == "pending") && (!q || lc([p.name, p.country, p.city].join(" ")).includes(q));
    }).map((p, i) => [p, sc(p), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0]);
    const B = $("#sgl");
    B.innerHTML = L.slice(0, SGN).map((p) => {
      const r = rel(p.id), c = sc(p), why = c >= 3 ? "\ud83d\udccd M\u00eame ville" : c >= 2 ? "\ud83d\udccd M\u00eame province" : c >= 1 ? "\ud83d\udccd M\u00eame pays" : "", loc = [p.city, p.country].filter(Boolean).join(", ");
      const act = !r ? `<button data-a="${p.id}">Inviter</button>` : r.a == me.id ? '<span class="t">\u23f3 En attente de confirmation</span>' : `<button data-k="${p.id}">Accepter</button><button class="g" data-x="${p.id}">Refuser</button>`;
      return `<div class="r sp" style="align-items:flex-start">${av(p.avatar, p.id)}<span style="flex:1;min-width:0"><b>${esc(p.name)}</b><br><span class="t">${esc(loc)}</span>${why ? `<br><span class="tag">${why}</span>` : ""}</span><span style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">${act}<button class="g" data-u="${p.id}">\ud83d\udc41 Profil</button></span></div>`;
    }).join("") || '<p class="t">Aucune suggestion pour le moment.</p>';
    if (L.length > SGN) B.insertAdjacentHTML("beforeend", '<div class="r" style="justify-content:center"><button class="g" id="sgm">Voir plus</button></div>');
    B.querySelectorAll("[data-a]").forEach((e) => e.onclick = async () => {
      if (await invite(e.dataset.a)) drawSg(true);
    });
    B.querySelectorAll("[data-k]").forEach((e) => e.onclick = async () => {
      await respond(e.dataset.k, "accepted");
      drawSg(true);
    });
    B.querySelectorAll("[data-x]").forEach((e) => e.onclick = async () => {
      await respond(e.dataset.x, "refused");
      drawSg(true);
    });
    B.querySelectorAll("[data-u]").forEach((e) => e.onclick = () => openProfile(e.dataset.u));
    if ($("#sgm")) $("#sgm").onclick = () => {
      SGN += 20;
      drawSg(true);
    };
  }
  $("#sgq").oninput = () => {
    clearTimeout(sgT);
    sgT = setTimeout(() => drawSg(), 300);
  };
  let GV = null;
  function dl(u) {
    const base = u.split("?")[0], n = "hexa-" + Date.now() + "." + (base.split(".").pop() || "jpg").slice(0, 4), a = document.createElement("a");
    a.href = u + (u.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(n);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  async function loadProfs(ids) {
    const m = ids.filter((i) => i && !PROF[i]);
    if (!m.length) return;
    const { data } = await sb.from("profiles").select("id,name,avatar,country,city").in("id", m);
    (data || []).forEach((p) => PROF[p.id] = p);
  }
  async function drawGroups() {
    GV = null;
    const gv = $("#gv");
    gv.hidden = false;
    gv.innerHTML = '<div class="c"><div class="r" style="margin:0"><button class="g" id="gx">\u2190 Retour</button><h3 style="margin:0;flex:1">\ud83d\udc65 Groupes</h3><button id="gnew">\u2795 Nouveau groupe</button></div></div><div id="gl"></div>';
    $("#gx").onclick = () => gv.hidden = true;
    $("#gnew").onclick = newGroup;
    const mem = await sb.from("group_members").select("group_id").eq("user_id", me.id);
    if (mem.error) return $("#gl").innerHTML = '<p class="t" style="padding:12px">' + esc(mem.error.message) + "</p>";
    const ids = (mem.data || []).map((x) => x.group_id), gs = ids.length ? (await sb.from("groups").select("*").in("id", ids)).data || [] : [];
    $("#gl").innerHTML = gs.map((g) => `<div class="c cr" data-g="${g.id}" data-n="${esc(g.name)}"><div class="av big2" style="display:flex;align-items:center;justify-content:center;font-size:26px">\ud83d\udc65</div><div style="flex:1"><div class="nm">${esc(g.name)}</div></div></div>`).join("") || '<p class="t" style="text-align:center">Aucun groupe pour le moment.</p>';
    $$("#gl [data-g]").forEach((e) => e.onclick = () => openGroup(e.dataset.g, e.dataset.n));
  }
  async function newGroup() {
    await loadFriends();
    $("#gv").innerHTML = '<div class="c"><div class="r" style="margin:0 0 8px"><button class="g" id="gx">\u2190 Retour</button><h3 style="margin:0;flex:1">\u2795 Nouveau groupe</h3></div><label class="f">Nom du groupe</label><input id="gname" maxlength="60"><label class="f">Choisir les membres (parmi vos amis)</label><div id="gpick">' + (FP.map((f) => `<label class="sw"><span>${av(f.avatar, "")}${esc(f.name)}</span><input type="checkbox" value="${f.id}"></label>`).join("") || '<p class="t">Invitez d\'abord des amis (\ud83d\udc65 en haut).</p>') + '</div><button class="big" id="gok">Cr\u00e9er le groupe</button></div>';
    $("#gx").onclick = drawGroups;
    $("#gok").onclick = async () => {
      const name = $("#gname").value.trim(), uids = [...$$("#gpick input:checked")].map((i) => i.value);
      if (!name) return alert("Donnez un nom au groupe.");
      if (!uids.length) return alert("Choisissez au moins un ami.");
      const { data, error } = await sb.rpc("create_group", { gname: name, uids });
      if (error) return alert("Erreur : " + error.message);
      openGroup(data, name);
    };
  }
  async function openGroup(id, name) {
    GV = id;
    $("#gv").hidden = false;
    $("#gv").innerHTML = `<div class="c"><div class="r" style="margin:0 0 8px"><button class="g" id="gx">\u2190</button><b style="flex:1">\ud83d\udc65 ${esc(name)}</b><button class="g" id="gmem">Membres</button></div><div id="gmsgs" style="max-height:55vh;overflow:auto"></div><div class="r"><input id="gt" placeholder="Message au groupe\u2026" style="flex:1;width:auto"><button id="gs">Envoyer</button></div></div>`;
    $("#gx").onclick = drawGroups;
    $("#gmem").onclick = () => groupMembers(id, name);
    $("#gs").onclick = async () => {
      const v = $("#gt").value.trim();
      if (!v) return;
      $("#gt").value = "";
      const r = await sb.from("group_messages").insert({ group_id: GV, body: v });
      if (r.error) alert("Erreur : " + r.error.message);
      loadG();
    };
    await loadG();
  }
  async function loadG() {
    if (!GV) return;
    const { data, error } = await sb.from("group_messages").select("*").eq("group_id", GV).order("created_at").limit(200), box = $("#gmsgs");
    if (!box) return;
    if (error) return box.innerHTML = '<p class="t">' + esc(error.message) + "</p>";
    await loadProfs([...new Set((data || []).map((m) => m.sender))]);
    box.innerHTML = (data || []).map((m) => `<div class="msg ${m.sender == me.id ? "me" : ""}">${m.sender == me.id ? "" : `<b style="font-size:12px">${esc((PROF[m.sender] || {}).name || "")}</b><br>`}${esc(m.body)}</div>`).join("") || '<p class="t">\u2026</p>';
    box.scrollTop = 1e9;
  }
  async function groupMembers(id, name) {
    await loadFriends();
    const { data } = await sb.from("group_members").select("user_id").eq("group_id", id), ids = (data || []).map((x) => x.user_id);
    await loadProfs(ids);
    const cand = FP.filter((f) => !ids.includes(f.id));
    $("#gv").innerHTML = `<div class="c"><div class="r" style="margin:0 0 8px"><button class="g" id="gx">\u2190</button><h3 style="margin:0;flex:1">\ud83d\udc65 ${esc(name)}</h3></div><h3>${T("Membres")} (${ids.length})</h3>` + ids.map((u) => `<div class="r">${av((PROF[u] || {}).avatar, u == me.id ? "" : u)}<span>${esc(u == me.id ? P.name || "" : (PROF[u] || {}).name || "")}${u == me.id ? " (vous)" : ""}</span></div>`).join("") + (cand.length ? `<h3 style="margin-top:14px">Ajouter des amis</h3><div id="gadd">${cand.map((f) => `<label class="sw"><span>${esc(f.name)}</span><input type="checkbox" value="${f.id}"></label>`).join("")}</div><button id="gaddb">Ajouter</button>` : "") + '<p><button class="g" id="gleave" style="color:var(--rd)">\ud83d\udeaa Quitter le groupe</button></p></div>';
    $("#gx").onclick = () => openGroup(id, name);
    if ($("#gaddb")) $("#gaddb").onclick = async () => {
      const u = [...$$("#gadd input:checked")].map((i) => i.value);
      if (!u.length) return;
      const { error } = await sb.rpc("add_to_group", { g: id, uids: u });
      if (error) return alert("Erreur : " + error.message);
      groupMembers(id, name);
    };
    $("#gleave").onclick = async () => {
      if (!confirm(T("Quitter ce groupe ?"))) return;
      const { error } = await sb.from("group_members").delete().match({ group_id: id, user_id: me.id });
      if (error) return alert("Erreur : " + error.message);
      drawGroups();
    };
  }
  $("#gbtn").onclick = drawGroups;
  function drawMe() {
    $("#myp").innerHTML = pHTML(P);
    loadHist(me.id, $("#myh"));
    const x = P.extra || {}, l = P.links || {}, s = (i, v) => {
      $("#" + i).value = v || "";
    };
    s("e_bio", P.bio);
    s("e_city", P.city);
    s("e_job", x.job);
    s("e_work", x.work);
    s("e_school", x.school);
    s("e_rel", x.rel);
    s("e_lang", x.lang);
    s("e_int", x.int);
    s("e_web", x.web);
    for (const k in LK) s("l_" + k, l[k]);
    if (!$("#e_c").dataset.ok) {
      $("#e_c").dataset.ok = 1;
      geoSel("e_c", "e_p", (P.details || {}).iso, P.province || (P.details || {}).province);
      geoSel("o_c", "o_p", x.origin_iso, x.origin_province);
    }
    $("#nst").innerHTML = [["msg", "\u{1F4AC} Messages priv\xE9s"], ["ami", "\u{1F465} Invitations d'amis"], ["com", "\u{1F49C} Commentaires et j'aime"], ["anniv", "\u{1F382} Anniversaires"], ["vid", "\u{1F3AC} Nouvelles vid\xE9os"]].map(([k, t]) => `<label class="sw"><span>${t}</span><input type="checkbox" data-n="${k}" ${st[k] === false ? "" : "checked"}></label>`).join("");
    $$("#nst input").forEach((i) => i.onchange = async () => {
      st[i.dataset.n] = i.checked;
      await sb.from("profiles").update({ settings: st }).eq("id", me.id);
    });
  }
  $("#nt").onclick = async () => {
    try {
      const r = await Notification.requestPermission();
      $("#nt").textContent = r == "granted" ? "\u{1F514} Notifications activ\xE9es" : "\u{1F515} Notifications refus\xE9es";
    } catch (e) {
    }
  };
  $("#e_save").onclick = async () => {
    const v = (i) => $("#" + i).value.trim(), c = gc("e_c"), p = gc("e_p"), oc = gc("o_c"), op = gc("o_p"), links = {};
    for (const k in LK) if (v("l_" + k)) links[k] = v("l_" + k);
    const upd = { bio: v("e_bio"), city: v("e_city"), country: c.name || P.country, province: p.name, links, extra: { job: v("e_job"), work: v("e_work"), school: v("e_school"), rel: v("e_rel"), lang: v("e_lang"), int: v("e_int"), web: v("e_web"), origin_country: oc.name, origin_iso: oc.iso, origin_province: op.name }, details: __spreadProps(__spreadValues({}, P.details || {}), { iso: c.iso || (P.details || {}).iso }) };
    const f = $("#e_av").files[0];
    try {
      if (f) upd.avatar = await up("avatars", await small(f, 200), "jpg");
      const { error } = await sb.from("profiles").update(upd).eq("id", me.id);
      if (error) throw error;
      Object.assign(P, upd);
      $("#e_av").value = "";
      drawMe();
      alert("Profil enregistr\xE9 \u2714");
    } catch (e) {
      alert("\xC9chec : " + e.message);
    }
  };
  start();
};
