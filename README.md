<p align="center">
  <img src="assets/logo.png" width="480" alt="BlockShell">
</p>

<p align="center">
  <a href="#english">English</a> · <a href="#한국어">한국어</a> ·
  <a href="https://github.com/stack1245/BlockShell/releases/download/v1.1.2/BlockShell-1.1.2-fabric-mc26.4-26.4.1.jar">Download BlockShell 1.1.2</a>
</p>

## English

BlockShell is a client-side Fabric mod that opens a local shell inside Minecraft Java Edition. Press **F7** to run a command, hide the terminal to return to the game, and reopen it to check the result. Your session stays active while hidden.

Starting with 1.1.2, joining a world starts your default shell. Opening the first tab prepares one spare shell for the next tab. Each new shell can run your profile scripts in the background.

> [!WARNING]
> Commands run on your computer with the same permissions as Minecraft. They can change or delete files. BlockShell does not filter commands or isolate the shell. Only run commands you understand.

### Installation

[BlockShell 1.1.2](https://github.com/stack1245/BlockShell/releases/tag/v1.1.2) supports Minecraft 26.4 and 26.4.1 with the same JAR. [1.1.0](https://github.com/stack1245/BlockShell/releases/tag/v1.1.0) and [1.0.0](https://github.com/stack1245/BlockShell/releases/tag/v1.0.0) are for 26.4 only. Install one version at a time.

1. Set up **Minecraft Java Edition 26.4 or 26.4.1** with **Java 25** and [Fabric Loader](https://fabricmc.net/use/installer/) **0.20.1 or later**.
2. Download [BlockShell 1.1.2](https://github.com/stack1245/BlockShell/releases/download/v1.1.2/BlockShell-1.1.2-fabric-mc26.4-26.4.1.jar) and [Fabric API for both versions](https://maven.fabricmc.net/net/fabricmc/fabric-api/fabric-api/0.169.5+26.4.1/fabric-api-0.169.5+26.4.1.jar). Choose the JAR under **Releases → Assets** on GitHub.
3. Remove any older BlockShell JAR. Place both JARs in the `mods` folder of the Minecraft instance you play. In Prism Launcher, right-click the instance and select **Edit → Mods → Add File**.
4. Launch the Fabric instance and enter a world. No server installation is required.

### Usage

| Action | How |
| --- | --- |
| Open or resume the shell | Press **F7** in a world. The first session starts in your home directory. |
| Run a command | Type `echo BlockShell` and press **Enter**. |
| Hide the terminal | Press **F7** or **Esc**. Running commands continue. |
| Open a tab | Click **+** for the default shell or use the arrow beside it to choose an installed shell. |
| Switch tabs | Click a tab or scroll over the tab bar. |
| Close a tab | Click **×** or type `exit` and press **Enter**. |
| Change the shortcut | Open **Options → Controls → Key Binds → BlockShell → Toggle Terminal**. |

To change shells, open **Options → BlockShell**. In the Korean settings screen, select a shell under **기본 셸**, then click **완료**. Choose **자동 감지** for automatic detection. The new setting applies to new tabs.

BlockShell supports Windows, macOS, and Linux.

## 한국어

BlockShell은 마인크래프트 자바 에디션 안에서 내 컴퓨터의 셸을 여는 클라이언트 전용 Fabric 모드입니다. **F7**로 명령을 실행하고 화면을 숨긴 뒤, 게임을 하다가 다시 열어 결과를 확인할 수 있습니다.

1.1.2부터 월드에 들어가면 기본 셸을 실행하고, 첫 탭을 열면 예비 셸을 하나 준비합니다. 백그라운드에서 실행되는 셸도 프로필 스크립트를 실행할 수 있습니다.

> [!WARNING]
> 명령은 마인크래프트와 같은 권한으로 내 컴퓨터에서 실행되며 파일을 변경하거나 삭제할 수 있습니다. BlockShell은 명령을 필터링하거나 실행 환경을 격리하지 않습니다. 내용을 이해하는 명령만 실행하십시오.

### 설치 방법

[BlockShell 1.1.2](https://github.com/stack1245/BlockShell/releases/tag/v1.1.2)은 같은 JAR로 마인크래프트 26.4와 26.4.1을 지원합니다. [1.1.0](https://github.com/stack1245/BlockShell/releases/tag/v1.1.0)과 [1.0.0](https://github.com/stack1245/BlockShell/releases/tag/v1.0.0)은 26.4 전용입니다. 한 번에 한 버전만 설치하세요.

1. **마인크래프트 자바 에디션 26.4 또는 26.4.1**에 **Java 25**와 [Fabric Loader](https://fabricmc.net/use/installer/) **0.20.1 이상**을 설치합니다.
2. [BlockShell 1.1.2](https://github.com/stack1245/BlockShell/releases/download/v1.1.2/BlockShell-1.1.2-fabric-mc26.4-26.4.1.jar)와 [두 버전 공용 Fabric API](https://maven.fabricmc.net/net/fabricmc/fabric-api/fabric-api/0.169.5+26.4.1/fabric-api-0.169.5+26.4.1.jar)를 내려받습니다. GitHub에서는 **Releases → Assets**에 있는 JAR 파일을 선택합니다.
3. 기존 BlockShell JAR을 빼고 플레이할 인스턴스의 `mods` 폴더에 두 JAR 파일을 넣습니다. Prism Launcher에서는 인스턴스를 우클릭한 뒤 **편집 → 모드 → 파일 추가**로 설치할 수 있습니다.
4. Fabric 인스턴스를 실행하고 월드에 접속합니다. 서버에는 설치할 필요가 없습니다.

### 사용법

| 동작 | 방법 |
| --- | --- |
| 셸 열기·다시 열기 | 월드에서 **F7**을 누릅니다. 첫 세션은 사용자 홈 폴더에서 시작합니다. |
| 명령 실행 | `echo BlockShell`을 입력하고 **Enter**를 누릅니다. |
| 화면 숨기기 | **F7** 또는 **Esc**를 누릅니다. 실행 중인 명령은 계속 진행됩니다. |
| 새 탭 | **+**로 기본 셸을 열거나 옆 화살표에서 설치된 셸을 선택합니다. |
| 탭 전환 | 탭을 클릭하거나 탭 표시줄에서 휠을 굴립니다. |
| 탭 종료 | **×**를 누르거나 `exit`를 입력하고 **Enter**를 누릅니다. |
| 단축키 변경 | **설정 → 조작 → 키 설정 → BlockShell → 터미널 토글**에서 변경합니다. |

셸을 바꾸려면 **설정 → BlockShell → 기본 셸**에서 설치된 셸을 선택하고 **완료**를 누릅니다. 운영체제에 맞게 자동으로 선택하려면 **자동 감지**를 고릅니다. 변경한 설정은 새 탭부터 적용됩니다.

Windows, macOS, Linux에서 사용할 수 있습니다.

---

© 2026 stack1245. All Rights Reserved.
