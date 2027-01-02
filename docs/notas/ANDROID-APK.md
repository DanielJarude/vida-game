# VIDA para Android (APK)

O site oferece **"Baixar o app para Android"** na tela inicial e no menu do jogo (`src/ui/telas/BaixarApp.tsx`). O link
aponta para `android/vida.apk`, que mora em `public/android/` e entra no `dist/` do site como qualquer arquivo
estático.

## O que é o APK

- O jogo inteiro, **dentro do app** (Capacitor 6, WebView do Android): roda sem internet desde a instalação; os saves
  ficam no IndexedDB do aparelho, como no navegador.
- Pacote `br.vida.app` desde a VIDA 70 (antes, `br.vida.jogo`), Android 5.1+ (minSdk 22 do Capacitor 6), alvo SDK 34.
- O service worker do PWA **não** vai para dentro do app (os arquivos já estão no aparelho).
- Assinado com a **chave fixa do VIDA**, desde a VIDA 70: cada versão instala por cima da anterior e as vidas ficam. O
  número da versão sai de `VERSAO_ATUAL` (70 → 7000; 70.1 → 7001). Instala por "arquivo baixado" (o Android pede para
  permitir fontes desconhecidas). Para a Play Store seria preciso um AAB.
- **Baixar arquivos:** o WebView ignora o `<a download>`. `scripts/android/baixar-no-app.js` entrega o arquivo ao
  `VidaPlugin.java`, que grava em Downloads (Android 10+) ou onde a pessoa escolher (antes disso).

## A chave (não perder)

Fica fora do repositório, que é **público**: `C:\Daniel\vida-android\chave\` (`vida.keystore` e `chave.properties`).
Precisa de uma cópia em outro lugar. Sem ela, nenhuma versão futura instala por cima, e desinstalar apaga as vidas. Foi o
que houve com a chave de depuração antiga, criada num ambiente temporário e perdida: daí o pacote novo. O app antigo
continua no aparelho, ao lado do novo, com as vidas que já tinha.

## Onde o botão aparece (e onde não)

- Aparece no navegador (site e PWA instalado).
- Não aparece dentro do próprio app (Capacitor) nem dentro do iframe do itch.io (o pacote do itch não leva o APK:
  `scripts/itch/empacotar.mjs` exclui `android/`).
- O APK **não** entra no precache do service worker (as `globPatterns` do `vite.config.ts` não incluem `.apk`):
  quem joga no navegador não baixa 9 MB à toa.

## Como gerar de novo

Pré-requisitos, fora do projeto (nada disso entra no `package.json` do jogo): um JDK 17 (`JAVA_HOME`), um Android SDK
com `platforms;android-34` e `build-tools;34.0.0` (`ANDROID_HOME`) e a pasta da chave (`APK_CHAVE`). Neste computador,
tudo está em `C:\Daniel\vida-android` (Git Bash):

```sh
npm run build
R=/c/Daniel/vida-android
export JAVA_HOME="$(cygpath -w $R/jdk/jdk-17*)" ANDROID_HOME='C:\Daniel\vida-android\sdk' GRADLE_USER_HOME='C:\Daniel\vida-android\gradle'
export APK_DIR='C:\Daniel\vida-android\trabalho' APK_CHAVE='C:\Daniel\vida-android\chave' PATH="$(ls -d $R/node/node-v22*):$PATH"
node scripts/android/gerar-apk.mjs
```

O script instala o Capacitor numa pasta de trabalho própria, copia o `dist/` (sem service worker e sem o próprio APK)
para dentro do projeto Android, gera os ícones, roda `gradlew assembleRelease` e copia o resultado para
`public/android/vida.apk`. Depois, um novo `npm run build` leva o APK para o `dist/`.

**Atenção:** o APK leva o jogo da build em que foi gerado. Ao publicar uma versão nova do jogo, gerar o APK de novo
(senão o app instalado fica na versão antiga — não há atualização automática fora da loja).

## Limitações conhecidas

- Sem atualização automática. Desde a VIDA 71, o app avisa quando há APK novo no site: a build grava `versao.json`
  (`versao` é a do site; `apk` é a que está dentro de `public/android/vida.apk`, lida do próprio arquivo). O app compara a
  dele com `apk`. Por isso a ordem é: build, gerar o APK, **build de novo**, publicar. Sem a segunda build, `apk` fica
  velho (ou ausente) e o aviso não aparece. Quem tem o app da VIDA 70 não recebe aviso: aquele app não procura.
- O APK é um binário de ~9 MB versionado em `public/android/`: cada regeneração acrescenta esse tamanho ao histórico.

## Histórico de geração

- REWORK 4 (`b7985ba`): primeira geração.
- FIX pós-REWORK 4 (depois de `1b10163`): regenerado a partir do build com as redes sociais 2.0 e as abas de Tempo
  livre; JDK 17.0.20 (Temurin) e Android SDK (platforms;android-34, build-tools;34.0.0) baixados fora do repositório.
  Junto: o jogo não tenta mais registrar o service worker dentro do app (`ui/pwa/registrar.ts`). Não testado em aparelho.
- REWORK 6 (identidade visual): regenerado a partir do build final do pacote (o REWORK 5 não tinha regenerado);
  JDK 17.0.20.1 (Temurin) e Android SDK 34 baixados fora do repositório. SHA-256
  `b26ea1f7a6060d1473c07fdf6828cd2c6f473b03bf4bf47c41f98034da5da9cd`; `assets/public` idêntico ao `dist/` (sem
  service worker). Não testado em aparelho.
- VIDA 70 (25/12/2026): pacote `br.vida.app`, chave fixa, código 7000. SHA-256
  `c15634e7510a798b9a0f92661209faa8f461ce909eb28bae6f337f232830c453`. Testado no emulador (Android 14, WebView 113):
  nascer, viver um ano, exportar para Downloads, importar, o voltar do aparelho, reabrir sem internet e instalar por
  cima sem perder a vida. Não testado em aparelho real, no Android 9 ou anterior, nem o salvar da imagem do livro.
- VIDA 71.1 (26/12/2026): código 7101, mesma chave. SHA-256
  `67cd40effd6391a27e40aacd265e7f51b4064dcba22e62ee11b8570cc743fcc2`. No emulador (Android 14, WebView 113), sem internet:
  instalou por cima da 70 com a vida mantida, viveu anos, fechou à força e reabriu. **Pendência:** na primeira rodada, uma vida
  da 70 sumiu ao reabrir (o WebView recriou o IndexedDB: "Creating DB ... since it was missing"; o localStorage ficou). Causa
  não encontrada. Não se repetiu em 9 paradas à força, na atualização 70 → 71.1 refeita, nem em 2 cortes de energia do
  emulador (nesses cortes não havia gravação em andamento). Não testados: aparelho real, o aviso de app novo (só depois de
  existir no site um APK mais novo que o instalado) e os presentes dentro do app (só no navegador).
- VIDA 72 (27/12/2026): código 7200, mesma chave. SHA-256
  `11d9c3d214b8dcbe70b593b8bebe61dbf0262aa4b61a7e66dad1f70f1853f9a3`. No emulador (Android 14), sem internet: instalou por cima da
  71.1 com a vida mantida, reabriu duas vezes e abriu os assuntos de conversa. Não testado em aparelho real.
- VIDA 73 (28/12/2026): código 7300, mesma chave. SHA-256
  `d10a265216c57d90fd4d1f55d312a28c4e8192f82dffe05b3b3343d93a5f194c`. No emulador (Android 14), sem internet: instalou por cima da
  72 com a vida mantida, entrou nela, fechou à força e reabriu. **Causa provável da pendência da 71.1:** num aparelho lento o
  banco (IndexedDB) passava de 4 segundos para abrir, e o jogo mostrava a reserva vazia ("Espaço vazio"), com os dados ainda no
  aparelho. A 73 espera até 90 segundos e avisa se não abrir. O "Creating DB" visto na 71.1 não foi reproduzido. Não testado em
  aparelho real.
- VIDA 74 (29/12/2026): código 7400, mesma chave. SHA-256
  `ca2cab61e6f9aa9620482731c7baf5ec779558efea8d2f952cfcba3315551d93`. No emulador (Android 14), sem internet: instalou por cima da
  73 com a vida mantida, entrou nela, fechou à força e reabriu. Não testado em aparelho real.
- VIDA 75 (29/12/2026): código 7500, mesma chave. SHA-256
  `1fbda476c078342f83d2c4cb2b4ab5f16ebdd710d4914c9f681a2bef6172ecf3`. No emulador (Android 14), sem internet: instalou por cima da
  74 com a vida mantida, entrou nela, fechou à força e reabriu. Não testado em aparelho real.
- VIDA 76 (29/12/2026): código 7600, mesma chave. SHA-256
  `91abf7959eaf3278557ecc76aa9151f4c088aae2fb9c7103efbd4d6699e567dc`. No emulador (Android 14), sem internet: instalou por cima da
  75 com a vida mantida, entrou nela, fechou à força, reabriu e mostrou as conquistas. Não testado em aparelho real.
- VIDA 77 (02/01/2027): código 7700, mesma chave. SHA-256
  `5a6a5d5fac5e0a75a3875f9f5cb11e073eb948127f264e6e1841474ff92cb9e8`. No emulador (Android 14), sem internet: instalou por cima da
  76 com a vida mantida, mostrou as novidades, fechou à força, reabriu e entrou na vida. Não testado em aparelho real.
