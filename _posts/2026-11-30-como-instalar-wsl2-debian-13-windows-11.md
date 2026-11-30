---
layout: post
title: "Como instalar o WSL 2 com Debian 13 no Windows 11: guia completo"
description: "Aprenda a instalar o WSL 2 com Debian 13 no Windows 11, configurar o ambiente Linux, atualizar pacotes e instalar ferramentas essenciais."
date: 2026-11-30 11:01:39 -03:00
tags: [WSL, "WSL 2", "Debian 13", "Windows 11", Linux, PowerShell, Microsoft, "código aberto", desenvolvimento]
---

Já imaginou utilizar Linux diretamente no Windows 11, executar comandos no terminal, instalar ferramentas de desenvolvimento, trabalhar com Python, Docker, Node.js, Git e até mesmo inteligência artificial, sem precisar abandonar o Windows?

Com o WSL 2, tudo isso é possível, gratuitamente.

Neste tutorial, você aprenderá a instalar e configurar o Debian 13 (Trixie) no Windows 11, desde a instalação até os primeiros comandos e configurações do ambiente Linux.

## 1. O que é o WSL?

O WSL (Windows Subsystem for Linux), ou Subsistema do Windows para Linux, é uma tecnologia desenvolvida pela Microsoft que permite executar distribuições Linux diretamente no Windows.

O WSL 2 utiliza um kernel Linux real em uma máquina virtual leve, gerenciada automaticamente pelo Windows.

Entre seus principais benefícios estão:

- Executar comandos e aplicações Linux.
- Trabalhar com Python, PHP, Node.js e outras linguagens.
- Executar Docker e contêineres.
- Desenvolver aplicações web.
- Administrar servidores remotamente via SSH.
- Trabalhar com bancos de dados.
- Utilizar ferramentas de inteligência artificial.
- Integrar ambientes Linux ao Visual Studio Code.

Tudo isso sem precisar configurar um dual boot ou gerenciar uma máquina virtual tradicional.

## 2. Por que utilizar o Debian 13?

O Debian é uma das distribuições Linux mais tradicionais e respeitadas do mundo. Conhecido pela estabilidade, segurança e confiabilidade, também serve de base para diversas outras distribuições, incluindo o Ubuntu.

O Debian 13, conhecido pelo codinome Trixie, foi lançado oficialmente em 9 de agosto de 2025.

Suas principais vantagens são:

- Baixo consumo de recursos em instalações mínimas.
- Excelente estabilidade.
- Grande disponibilidade de pacotes.
- Atualizações de segurança.
- Ampla comunidade de desenvolvedores.
- Ambiente ideal para desenvolvimento e administração de servidores.
- Software livre e de código aberto.

## 3. Requisitos para instalação

Antes de começar, certifique-se de que seu computador possui:

- Windows 11 atualizado.
- Processador compatível com virtualização.
- Virtualização habilitada na BIOS ou UEFI.
- Permissão de administrador no Windows.
- Conexão com a internet.
- Preferencialmente, 8 GB de memória RAM ou mais.
- Pelo menos 10 GB de espaço livre em disco, como recomendação inicial.

### Como verificar se a virtualização está habilitada

Pressione as teclas `Ctrl + Shift + Esc` para abrir o Gerenciador de Tarefas.

Em seguida:

1. Acesse a aba **Desempenho**.
2. Selecione **CPU**.
3. Localize a informação **Virtualização**.

O status deverá estar como **Habilitado**.

Caso esteja desabilitado, será necessário acessar a BIOS ou UEFI do computador e ativar a tecnologia Intel VT-x ou AMD-V, dependendo do processador.

## 4. Instalando o WSL 2 e o Debian

Abra o menu Iniciar do Windows e pesquise por **PowerShell**.

Clique com o botão direito sobre o aplicativo e selecione **Executar como administrador**.

Execute o seguinte comando:

```
wsl --install -d Debian
```

Esse comando permite instalar o WSL, habilitar os componentes necessários e baixar a distribuição Debian.

Aguarde a conclusão da instalação e reinicie o computador, caso seja solicitado.

### Instalando somente o WSL

Caso prefira instalar o WSL separadamente, sem baixar nenhuma distribuição neste primeiro momento, execute:

```
wsl --install --no-distribution
```

Reinicie o computador, caso necessário, e execute:

```
wsl --update
```

Defina o WSL 2 como versão padrão:

```
wsl --set-default-version 2
```

Para consultar as distribuições disponíveis, utilize:

```
wsl --list --online
```

Agora instale o Debian:

```
wsl --install -d Debian
```

## 5. Configurando o primeiro acesso ao Debian

Após a instalação, abra o menu Iniciar do Windows e procure pelo aplicativo **Debian**.

Você também poderá iniciar a distribuição diretamente pelo PowerShell:

```
wsl -d Debian
```

No primeiro acesso, será solicitada a criação de um usuário Linux.

Exemplo:

```
Enter new UNIX username: desenvolvedor
New password:
Retype new password:
```

Escolha um nome de usuário e uma senha segura.

**Atenção:** durante a digitação da senha, nenhum caractere será exibido no terminal. Esse comportamento é normal no Linux.

O usuário e a senha do Debian são independentes das credenciais utilizadas no Windows.

## 6. Verificando a versão do Debian

Dentro do terminal Linux, execute:

```
cat /etc/os-release
```

Se o Debian 13 estiver instalado, você deverá encontrar informações semelhantes a estas:

```
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
NAME="Debian GNU/Linux"
VERSION_ID="13"
VERSION="13 (trixie)"
VERSION_CODENAME=trixie
ID=debian
```

Você também poderá consultar a versão com:

```
cat /etc/debian_version
```

A versão instalada pode variar conforme a imagem disponibilizada no catálogo do WSL.

Caso o sistema apresente Debian 12 (Bookworm), consulte as notas oficiais de atualização para o Debian 13 antes de realizar uma migração.

## 7. Verificando se estamos utilizando o WSL 2

Retorne ao PowerShell do Windows e execute:

```
wsl --list --verbose
```

O resultado deverá ser semelhante a:

```
  NAME      STATE       VERSION
* Debian    Running     2
```

Caso a distribuição esteja utilizando o WSL 1, execute:

```
wsl --set-version Debian 2
```

Para definir o Debian como sua distribuição padrão:

```
wsl --set-default Debian
```

A partir de agora, você poderá iniciar o Debian simplesmente executando:

```
wsl
```

## 8. Atualizando o Debian 13

Com o Debian aberto, execute:

```
sudo apt update
sudo apt upgrade -y
```

O primeiro comando atualiza a lista de pacotes disponíveis. O segundo instala as atualizações encontradas.

Para remover dependências que não são mais necessárias:

```
sudo apt autoremove
```

Manter o sistema atualizado é uma prática importante para garantir segurança e estabilidade.

## 9. Instalando ferramentas essenciais

Agora vamos instalar alguns dos principais utilitários utilizados no desenvolvimento e na administração de sistemas Linux.

```
sudo apt install -y \
  curl \
  wget \
  git \
  nano \
  vim \
  htop \
  btop \
  unzip \
  zip \
  tree \
  jq \
  openssh-client \
  ca-certificates \
  build-essential \
  dnsutils \
  iputils-ping \
  python3 \
  python3-pip \
  python3-venv
```

Essas ferramentas permitem realizar downloads, editar arquivos, monitorar recursos, trabalhar com repositórios Git, desenvolver aplicações e acessar servidores remotos.

## 10. Configurando o idioma para português do Brasil

Instale o pacote responsável pelas configurações regionais:

```
sudo apt install -y locales
```

Execute:

```
sudo dpkg-reconfigure locales
```

Na lista apresentada, selecione:

```
pt_BR.UTF-8 UTF-8
```

Em seguida, defina `pt_BR.UTF-8` como idioma padrão do sistema.

Também é possível configurar diretamente:

```
sudo update-locale LANG=pt_BR.UTF-8
```

Feche e abra novamente o terminal para aplicar as alterações.

## 11. Configurando o fuso horário

Para configurar o fuso horário de Belém, no Pará, execute:

```
sudo ln -sf /usr/share/zoneinfo/America/Belem /etc/localtime
```

Depois execute:

```
sudo dpkg-reconfigure -f noninteractive tzdata
```

Verifique a data e a hora:

```
date
```

Você poderá substituir `America/Belem` pelo fuso horário correspondente à sua região.

## 12. Habilitando o Systemd no WSL 2

O Systemd é responsável pelo gerenciamento de serviços em diversas distribuições Linux.

Ele permite utilizar comandos como `systemctl` para iniciar, interromper e administrar serviços.

Primeiramente, verifique se já está habilitado:

```
ps -p 1 -o comm=
```

Caso o resultado seja `systemd`, não será necessário realizar nenhuma alteração.

Caso contrário, instale os pacotes necessários:

```
sudo apt install -y systemd systemd-sysv
```

Abra o arquivo de configuração do WSL:

```
sudo nano /etc/wsl.conf
```

Adicione a seguinte configuração, preservando outras configurações existentes:

```
[boot]
systemd=true
```

Para salvar no Nano, pressione `Ctrl + O`, confirme com Enter e saia utilizando `Ctrl + X`.

No PowerShell do Windows, execute:

```
wsl --shutdown
```

Abra novamente o Debian e verifique os serviços:

```
systemctl list-units --type=service
```

O Systemd estará disponível para gerenciar serviços Linux.

## 13. Acessando os arquivos do Windows pelo Linux

Uma das grandes vantagens do WSL é a integração entre os sistemas de arquivos.

A unidade C: do Windows pode ser acessada pelo Debian através do diretório:

```
cd /mnt/c
```

Para acessar os arquivos dos usuários do Windows:

```
cd /mnt/c/Users
```

Para listar os arquivos:

```
ls -la
```

### Acessando os arquivos do Linux pelo Windows

Abra o Explorador de Arquivos do Windows e digite na barra de endereço:

```
\\wsl.localhost\Debian
```

Você também poderá abrir o diretório atual do Linux no Explorador de Arquivos executando:

```
explorer.exe .
```

**Dica:** para obter melhor desempenho em projetos Linux, mantenha os arquivos de desenvolvimento dentro do sistema de arquivos do Debian.

Por exemplo:

```
mkdir -p ~/projetos
cd ~/projetos
```

## 14. Personalizando os recursos do WSL 2

O WSL 2 permite configurar limites de memória RAM, processadores e memória Swap.

No Windows, pressione `Win + R` e digite:

```
%USERPROFILE%
```

Crie um arquivo chamado:

```
.wslconfig
```

Como exemplo, para um computador com 16 GB de RAM, você poderá utilizar:

```
[wsl2]
memory=8GB
processors=4
swap=4GB
```

Essa configuração estabelece:

- Limite de memória RAM: 8 GB.
- Processadores disponíveis: 4 processadores lógicos.
- Memória Swap: 4 GB.

Ajuste os valores de acordo com os recursos disponíveis em seu computador.

Essa configuração é opcional e se aplica globalmente ao ambiente WSL 2, não apenas ao Debian.

Para aplicar as alterações, execute no PowerShell:

```
wsl --shutdown
```

Depois, abra novamente o Debian.

## 15. Principais comandos para administrar o WSL

Os comandos abaixo devem ser executados no PowerShell ou no Terminal do Windows.

| Comando                  | Função                           |
| ------------------------ | -------------------------------- |
| `wsl`                    | Iniciar a distribuição padrão    |
| `wsl -d Debian`          | Iniciar o Debian                 |
| `wsl --list --verbose`   | Listar distribuições instaladas  |
| `wsl --list --online`    | Listar distribuições disponíveis |
| `wsl --update`           | Atualizar o WSL                  |
| `wsl --version`          | Consultar a versão do WSL        |
| `wsl --status`           | Consultar o status do WSL        |
| `wsl --shutdown`         | Encerrar todo o ambiente WSL     |
| `wsl --terminate Debian` | Encerrar somente o Debian        |
| `wsl -d Debian -u root`  | Acessar o Debian como root       |

## 16. Realizando um backup do Debian

Antes de realizar grandes alterações no ambiente, é recomendável criar um backup.

No PowerShell, execute:

```
New-Item -ItemType Directory -Force C:\Backup
```

Encerre a distribuição:

```
wsl --terminate Debian
```

Exporte o sistema:

```
wsl --export Debian C:\Backup\debian13.tar
```

O arquivo gerado conterá o sistema de arquivos da distribuição, incluindo seus programas, configurações e arquivos internos.

### Restaurando o backup

Você poderá importar o backup como uma nova distribuição:

```
wsl --import Debian-Restaurado C:\WSL\Debian-Restaurado C:\Backup\debian13.tar --version 2
```

Para iniciar o sistema restaurado:

```
wsl -d Debian-Restaurado
```

Distribuições importadas podem iniciar como root por padrão. Nesse caso, configure novamente o usuário padrão.

## 17. Resolvendo problemas comuns

### Erro 0x80370102

Geralmente está relacionado à virtualização ou aos componentes necessários para executar o WSL 2.

Verifique se a virtualização está habilitada na BIOS e se o recurso Plataforma de Máquina Virtual está ativo no Windows.

### Instalação parada em 0%

Experimente realizar o download utilizando:

```
wsl --install --web-download -d Debian
```

### WSL desatualizado

Execute:

```
wsl --update
wsl --shutdown
```

Depois, abra novamente a distribuição.

### Esqueci a senha do usuário Linux

No PowerShell, acesse o Debian como root:

```
wsl -d Debian -u root
```

Altere a senha:

```
passwd desenvolvedor
```

Substitua `desenvolvedor` pelo nome do seu usuário Linux.

## Conclusão

Parabéns! Agora você possui um ambiente Linux integrado ao Windows 11, utilizando o Debian 13 e o WSL 2.

Com essa estrutura, você poderá transformar seu computador em uma poderosa estação de desenvolvimento, estudar Linux, criar aplicações, administrar servidores, trabalhar com automações e explorar ferramentas de inteligência artificial.

E o melhor: sem precisar abandonar o Windows.

Este é apenas o primeiro passo. A partir daqui, você poderá instalar Docker, configurar bancos de dados, executar servidores web e construir seus próprios projetos.

**Gostou deste tutorial? Compartilhe com seus amigos e continue explorando o universo Linux!**

## Referências oficiais

- [Microsoft Learn: Instalar o WSL](https://learn.microsoft.com/pt-br/windows/wsl/install)
- [Microsoft Learn: Comandos básicos do WSL](https://learn.microsoft.com/pt-br/windows/wsl/basic-commands)
- [Microsoft Learn: Configurações avançadas do WSL](https://learn.microsoft.com/pt-br/windows/wsl/wsl-config)
- [Site oficial do Debian](https://www.debian.org/)
- [Notas de lançamento do Debian 13](https://www.debian.org/releases/trixie/release-notes/)

---

Amiga, tutorial entregue, comandos organizados e nenhuma formatação dramática no caminho. Se esse guia te poupou uma busca no meio da instalação, você pode mandar uma **mensagem via Pix** para **pix@gean.me**. É opcional, qualquer valor é bem-vindo e, se o aplicativo bancário deixar, escreve um recado junto: as melhores mensagens podem aparecer nas próximas edições, com direito a salve, mas sem promessa de publicação garantida. 😂
