/**
 * Gera o APK do VIDA para Android a partir do build (`dist/`), com o Capacitor: o jogo inteiro vai DENTRO do app
 * (roda sem internet desde a instalação; os saves ficam no IndexedDB do aparelho). O APK sai assinado com a chave fixa
 * do VIDA (cada versão instala por cima da anterior sem perder as vidas) e é copiado para `public/android/vida.apk`.
 *
 * Pré-requisitos (fora do projeto — nada disso entra no package.json do jogo; ver docs/notas/ANDROID-APK.md):
 *   JAVA_HOME     um JDK 17
 *   ANDROID_HOME  um Android SDK com platforms;android-34 e build-tools;34.0.0
 *   APK_CHAVE     a pasta com vida.keystore e chave.properties (NUNCA vai para o repositório, que é público)
 *   APK_DIR       a pasta de trabalho (padrão: .android/, ignorado pelo git)
 * Uso:
 *   npm run build && node scripts/android/gerar-apk.mjs
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, copyFileSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const aqui = join(raiz, 'scripts/android');
const dist = join(raiz, 'dist');
const dir = resolve(process.env.APK_DIR ?? join(raiz, '.android'));
const chave = process.env.APK_CHAVE && resolve(process.env.APK_CHAVE);
const parar = m => { console.error(`ERRO: ${m}`); process.exit(1); };
const barra = p => p.replaceAll('\\', '/');

if (!existsSync(join(dist, 'index.html'))) parar('rode `npm run build` antes.');
if (!process.env.JAVA_HOME || !process.env.ANDROID_HOME) parar('defina JAVA_HOME (JDK 17) e ANDROID_HOME (SDK com android-34).');
// Sem a chave de sempre, o Android recusa instalar por cima, e desinstalar apaga as vidas: melhor não gerar.
if (!chave || !existsSync(join(chave, 'vida.keystore')) || !existsSync(join(chave, 'chave.properties'))) parar('defina APK_CHAVE: a pasta com vida.keystore e chave.properties.');
const props = Object.fromEntries(readFileSync(join(chave, 'chave.properties'), 'utf8').split(/\r?\n/).filter(Boolean).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const env = { ...process.env, VIDA_CHAVE: barra(join(chave, 'vida.keystore')), VIDA_CHAVE_SENHA: props.senha, VIDA_CHAVE_ALIAS: props.alias };
const sh = (cmd, cwd = dir) => execSync(cmd, { cwd, stdio: 'inherit', env });

// A versão do app é a do jogo ('70' → 7000, '70.1' → 7001): o Android só atualiza para um número maior.
const versao = /VERSAO_ATUAL = '([\d.]+)'/.exec(readFileSync(join(raiz, 'src/ui/novidadesVersao.ts'), 'utf8'))?.[1] ?? parar('VERSAO_ATUAL não encontrada.');
const [maior, menor = 0] = versao.split('.').map(Number);
const codigo = maior * 100 + menor;
if (!readdirSync(join(dist, 'assets')).some(f => /^NotasDaVersao-.*\.js$/.test(f) && readFileSync(join(dist, 'assets', f), 'utf8').includes(`versao:"${versao}"`))) parar(`o dist/ não é da VIDA ${versao}: rode \`npm run build\`.`);
mkdirSync(dir, { recursive: true });

// 1. O Capacitor, num diretório de trabalho próprio (não mexe nas dependências do jogo).
if (!existsSync(join(dir, 'node_modules/@capacitor/android'))) {
  if (!existsSync(join(dir, 'package.json'))) writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'vida-android', private: true }, null, 2));
  sh('npm i @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6');
}
writeFileSync(join(dir, 'capacitor.config.json'), JSON.stringify({ appId: 'br.vida.jogo', appName: 'VIDA', webDir: 'www', android: { backgroundColor: '#22262c' } }, null, 2));

// 2. O jogo dentro do app: o build inteiro, menos o service worker (no app, os arquivos já estão no aparelho) e o
//    próprio APK (que não cabe dentro dele mesmo). Mais o script que troca o "baixar" do navegador pelo do aparelho.
rmSync(join(dir, 'www'), { recursive: true, force: true });
cpSync(dist, join(dir, 'www'), { recursive: true, filter: s => !/[\\/](sw\.js|workbox-[\w-]+\.js)(\.map)?$/.test(s) && !/[\\/]android([\\/]|$)/.test(s.slice(dist.length)) });
copyFileSync(join(aqui, 'baixar-no-app.js'), join(dir, 'www/baixar-no-app.js'));
const pagina = join(dir, 'www/index.html');
writeFileSync(pagina, readFileSync(pagina, 'utf8').replace('<head>', '<head>\n    <script src="./baixar-no-app.js"></script>'));

// 3. O projeto Android (uma vez) e a cópia do jogo para dentro dele.
if (!existsSync(join(dir, 'android'))) sh('npx cap add android');
sh('npx cap copy android');
const main = join(dir, 'android/app/src/main');
copyFileSync(join(aqui, 'VidaPlugin.java'), join(main, 'java/br/vida/jogo/VidaPlugin.java'));
writeFileSync(join(main, 'java/br/vida/jogo/MainActivity.java'), `package br.vida.jogo;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle b) {
        registerPlugin(VidaPlugin.class);
        super.onCreate(b);
        // O voltar do aparelho volta uma tela do jogo; na primeira, o app vai para o fundo, sem fechar a vida aberta.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView w = getBridge().getWebView();
                if (w.canGoBack()) w.goBack();
                else moveTaskToBack(true);
            }
        });
    }
}
`);

// 4. O ícone do VIDA (o mesmo do PWA) em todas as densidades, com o adaptativo do Android 8+; sem a abertura do Capacitor.
const res = join(main, 'res');
const icone = join(raiz, 'public/icones/icone-512.png');
for (const d of readdirSync(res)) {
  if (d.startsWith('mipmap-anydpi')) { rmSync(join(res, d), { recursive: true, force: true }); continue; }
  if (d.startsWith('drawable') && existsSync(join(res, d, 'splash.png'))) { rmSync(join(res, d, 'splash.png')); continue; }
  if (!d.startsWith('mipmap-') || !statSync(join(res, d)).isDirectory()) continue;
  for (const f of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) if (existsSync(join(res, d, f))) copyFileSync(icone, join(res, d, f));
}
mkdirSync(join(res, 'mipmap-anydpi-v26'), { recursive: true });
mkdirSync(join(res, 'drawable-nodpi'), { recursive: true });
copyFileSync(join(raiz, 'public/icones/icone-maskable-512.png'), join(res, 'drawable-nodpi/vida_icone.png'));
// O maskable já traz a margem de segurança dele: ocupa a camada inteira, o fundo só completa a cor.
for (const f of ['ic_launcher.xml', 'ic_launcher_round.xml']) writeFileSync(join(res, 'mipmap-anydpi-v26', f), '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/vida_fundo" /><foreground android:drawable="@drawable/vida_icone" /></adaptive-icon>\n');
writeFileSync(join(res, 'values/vida.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="vida_fundo">#121010</color></resources>\n');
writeFileSync(join(res, 'drawable/splash.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android"><solid android:color="#22262c" /></shape>\n');

// 5. Identidade, versão e assinatura. O pacote é `br.vida.app`: o antigo (`br.vida.jogo`) saiu com uma chave que se
//    perdeu, e o Android não deixaria instalar por cima; assim os dois convivem e ninguém perde a vida antiga.
const gradle = join(dir, 'android/app/build.gradle');
let g = readFileSync(gradle, 'utf8')
  .replace(/applicationId "[^"]+"/, 'applicationId "br.vida.app"')
  .replace(/versionCode \d+/, `versionCode ${codigo}`)
  .replace(/versionName "[^"]+"/, `versionName "${versao}"`);
if (!g.includes('VIDA_CHAVE')) g = g.replace(/    buildTypes \{\s+release \{/, `    signingConfigs {
        vida {
            storeFile file(System.getenv("VIDA_CHAVE"))
            storePassword System.getenv("VIDA_CHAVE_SENHA")
            keyAlias System.getenv("VIDA_CHAVE_ALIAS")
            keyPassword System.getenv("VIDA_CHAVE_SENHA")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.vida`);
if (!g.includes('br.vida.app') || !g.includes('signingConfig signingConfigs.vida') || !g.includes(`versionCode ${codigo}`)) parar('o build.gradle do Capacitor mudou de forma: conferir a etapa 5.');
writeFileSync(gradle, g);

// 6. O APK → public/android/vida.apk.
writeFileSync(join(dir, 'android/local.properties'), `sdk.dir=${barra(process.env.ANDROID_HOME)}\n`);
sh(`${process.platform === 'win32' ? '.\\gradlew.bat' : './gradlew'} assembleRelease --no-daemon`, join(dir, 'android'));
const apk = join(dir, 'android/app/build/outputs/apk/release/app-release.apk');
mkdirSync(join(raiz, 'public/android'), { recursive: true });
copyFileSync(apk, join(raiz, 'public/android/vida.apk'));
console.log(`APK: public/android/vida.apk · VIDA ${versao} (código ${codigo}) · ${(statSync(apk).size / 1048576).toFixed(1)} MB`);
