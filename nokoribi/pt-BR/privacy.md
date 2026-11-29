---
layout: nokoribi-legal
lang: pt-BR
section: privacy
title: "Política de Privacidade"
heading_id: "politica-de-privacidade"
updated_label: "Última atualização: 8 de outubro de 2026"
---

<details class="legal-toc" markdown="block">
<summary>Índice</summary>

* TOC
{:toc}

</details>

## Introdução

O Nokoribi (“aplicativo”) respeita sua privacidade e se compromete a proteger seus dados pessoais. Esta Política de Privacidade explica quais informações coletamos e como as usamos.

## Informações que coletamos

### Dados de perfil

O aplicativo solicita os seguintes dados para criar seu perfil:

- Apelido
- Data de nascimento
- Gênero
- Data-alvo personalizada, se você definir uma

Esses dados de perfil são armazenados no dispositivo e no Firebase Firestore, inclusive no modo individual. Enquanto você mantiver um vínculo com outra pessoa no aplicativo, um perfil compartilhado também será armazenado.

### Autenticação anônima do Firebase
{: #firebase-anonymous-authentication-1}

O aplicativo usa a autenticação anônima do Firebase e dispensa o cadastro de e-mail e senha. Ele usa um identificador anônimo gerado para cada usuário para armazenar e recuperar o perfil, os registros de texto, as preferências e as datas comemorativas. Esse identificador também é usado para compartilhar dados enquanto o vínculo com outra pessoa estiver ativo. O armazenamento e a recuperação dependem da versão do aplicativo e das condições descritas a seguir. O aplicativo não oferece o recurso Iniciar sessão com a Apple.

### Informações de uso e análise

O aplicativo usa o Firebase Analytics para entender como as pessoas o utilizam e melhorar seus recursos e sua qualidade. O Firebase Analytics coleta as seguintes informações:

- Eventos de interação, como abertura do aplicativo, conclusão da configuração inicial, uso de recursos e resultado do processo de compra
- Informações técnicas, como versão do aplicativo, tipo de dispositivo e sistema operacional
- Um identificador anônimo gerado a cada instalação do aplicativo
- Região aproximada estimada a partir do endereço IP

Não enviamos ao Firebase Analytics apelidos, datas de nascimento, gênero, identificadores de usuário do Firebase (UIDs), identificadores de casais, UIDs da pessoa vinculada, códigos de convite, textos de listas de desejos ou de tarefas compartilhadas, comentários, títulos ou datas de eventos comemorativos, fotos nem qualquer outro conteúdo de preenchimento livre. As informações coletadas pelo Firebase Analytics não são usadas para personalizar anúncios.

Quando você exclui sua conta, o aplicativo redefine o identificador do Analytics armazenado no dispositivo. As informações já enviadas podem ser mantidas de acordo com as práticas de retenção de dados do Google. Para mais detalhes, consulte a [Política de Privacidade do Google](https://policies.google.com/privacy).

### Dados da lista de desejos

A partir da versão 1.12, o texto dos desejos e dos registros de realização criados no aplicativo é armazenado no dispositivo e no Firebase Firestore. Esses registros incluem títulos, prazos, categorias, datas de conclusão e comentários. No modo individual, os registros ficam na sua área pessoal. Enquanto você estiver vinculado a outra pessoa, os registros ficam na área compartilhada e são compartilhados com essa pessoa. A Linha de memórias usa esse texto para exibir os desejos realizados. Esse armazenamento de texto online não inclui as fotos de realizações guardadas no dispositivo.

Na versão 1.11 e nas anteriores, o modo individual não oferece armazenamento online desses textos em uma área pessoal. Enquanto houver um vínculo com outra pessoa, os registros de texto são compartilhados por meio do Firebase Firestore.

### Preferências do usuário

A partir da versão 1.12, o tema escolhido, a unidade da contagem regressiva e a seleção de visualização das datas comemorativas ficam no dispositivo e na sua área privada no Firebase Firestore. Na versão 1.11 e nas anteriores, essas preferências não são salvas online em uma área privada. O aplicativo verifica com a Apple se você tem direito de acesso ao Pro.

### Tarefas compartilhadas

Os títulos, o estado de conclusão e a ordem das tarefas compartilhadas são armazenados no Firebase Firestore em uma lista associada ao vínculo atual. Não é criada uma cópia de segurança pessoal dessa lista.

### Configurações e fotos da tela inicial previstas para a versão 1.18

O estilo da tela inicial (Moderno ou Clássico), a foto escolhida, a posição de exibição e o nível de zoom ficam em uma área dedicada do dispositivo, separada da cor do tema. Uma foto sua usada na tela inicial também fica apenas no dispositivo. Ela não é enviada ao Firebase Firestore ou ao Firebase Storage, compartilhada com a pessoa vinculada nem sincronizada online. Essas configurações e fotos não podem ser recuperadas online. O armazenamento apenas no dispositivo não garante que os dados sejam excluídos de backups ou de transferências feitas pelo sistema operacional. A recuperação por esses meios também não é garantida.

As configurações da tela inicial e a foto que você escolheu são mantidas quando você desfaz o vínculo e removidas do dispositivo quando você exclui sua conta. É preciso ter o Pro para definir ou trocar uma foto sua. A foto já aplicada não é excluída pelo simples fato de o Pro expirar.

### Dados de datas comemorativas

Os títulos, as datas e as informações sobre as imagens de capa das datas comemorativas criadas no aplicativo são armazenados no Firebase Firestore e no Firebase Storage, tanto para datas pessoais quanto para as compartilhadas. As datas pessoais ficam disponíveis apenas para quem as criou. As datas compartilhadas também ficam disponíveis para a pessoa com quem você mantém o vínculo atual. Essas informações são usadas para exibir, editar e armazenar as datas comemorativas e permitir sua edição em conjunto.

### Dados de fotos

As fotos anexadas aos registros de realização normalmente ficam apenas no dispositivo. Se você ativar o compartilhamento online de fotos, somente as fotos de realizações que você escolher compartilhar serão armazenadas no Firebase Storage. Metadados como o estado do compartilhamento ficam no Firebase Firestore. As imagens de capa das datas comemorativas ficam no Firebase Storage, tanto para datas pessoais quanto para as compartilhadas. A pessoa com quem você mantém o vínculo atual pode ver online as fotos compartilhadas e as imagens de capa das datas compartilhadas.

### Denúncias de fotos compartilhadas

Se você denunciar uma foto compartilhada pela pessoa vinculada, armazenaremos no Firebase Firestore dados como o identificador da foto denunciada, o identificador do item da lista de desejos, os identificadores anônimos dos usuários, a data e o estado da denúncia. Usamos essas informações para ocultar a foto denunciada da sua tela, analisar fotos compartilhadas com conteúdo impróprio e operar o serviço com segurança.

### Informações sobre publicidade

O aplicativo usa o Google AdMob para exibir anúncios. O AdMob pode coletar as seguintes informações para personalizar a publicidade:

- Identificadores do dispositivo
- Endereço IP
- Informações sobre exibições de anúncios e cliques

Para mais detalhes, consulte a [Política de Privacidade do Google](https://policies.google.com/privacy).

### Transparência do Rastreamento em Apps
{: #app-tracking-transparency-1}

No iOS 14.5 ou posterior, podemos solicitar sua permissão para rastreamento com a finalidade de personalizar anúncios. A permissão é opcional, e o aplicativo funciona normalmente se você a recusar.

## Como usamos as informações

As informações coletadas são usadas para:

- Armazenar seu perfil, seus registros de texto e suas preferências, e recuperar os dados salvos quando a autenticação usa o mesmo identificador anônimo.
- Compartilhar dados com a pessoa vinculada no modo casal.
- Exibir, editar e armazenar datas comemorativas e permitir que vocês as editem em conjunto.
- Oferecer compartilhamento online de fotos, tratar denúncias e analisar fotos compartilhadas com conteúdo impróprio.
- Analisar o uso do aplicativo e melhorar seus recursos e sua qualidade.
- Exibir e otimizar anúncios.

## Divulgação a terceiros

O aplicativo usa serviços de terceiros, como Firebase, Google Analytics e Google AdMob, para autenticação, armazenamento e sincronização de dados (inclusive datas comemorativas), compartilhamento online de fotos, análise de uso e publicidade. Esses serviços podem tratar as informações de acordo com suas próprias políticas de privacidade. O aplicativo não vende seus dados pessoais nem os divulga a terceiros para fins diferentes dos descritos acima, salvo quando exigido por lei.

## Compras no aplicativo

O aplicativo oferece assinaturas e uma opção de compra única para acessar os recursos Pro. Os dados de pagamento são processados pela Apple. O aplicativo não os coleta diretamente.

## Recuperação de dados, fim do vínculo e exclusão da conta

As regras a seguir descrevem a recuperação de registros de texto e preferências salvos, a transferência de registros de texto e a exclusão de dados a partir da versão 1.12.

A recuperação online exige autenticação com o mesmo identificador anônimo e que os dados já tenham sido salvos no servidor. O aplicativo não oferece um login para recuperar os dados em um dispositivo novo. Alterações não enviadas e fotos de realizações guardadas apenas no dispositivo não podem ser recuperadas online em um dispositivo sem esses dados. Se uma transferência feita pelo sistema operacional preservar tanto os arquivos de fotos quanto as referências que correspondem a eles, o aplicativo os manterá. Isso não garante que a transferência pelo sistema operacional seja bem-sucedida nem que seja possível recuperar a autenticação.

Ao desfazer o vínculo, o texto dos desejos e das realizações compartilhados é mantido no modo somente leitura. Quando cada pessoa se conecta, o aplicativo transfere esse texto para a área pessoal dela. As tarefas compartilhadas, as datas comemorativas compartilhadas e suas imagens de capa estão sujeitas a exclusão, e as fotos compartilhadas deixam de estar disponíveis para visualização. Desfazer o vínculo, por si só, não exclui datas comemorativas pessoais, suas imagens de capa nem as fotos de realizações guardadas no dispositivo.

Ao excluir sua conta, o aplicativo remove seu perfil na nuvem, textos pessoais, preferências, registros de transferência, datas comemorativas pessoais e suas imagens de capa. Em seguida, remove a conta de autenticação e seus dados pessoais do dispositivo. O texto compartilhado permanece disponível para ser transferido à pessoa com quem você tinha o vínculo. Ele inclui o identificador anônimo de quem contribuiu originalmente.

Um registro da conta excluída, associado ao seu identificador anônimo, é mantido para impedir que os dados dessa conta sejam recriados. Durante a exclusão, informações como o antigo destino de compartilhamento são mantidas para permitir que o processo seja retomado. O registro mínimo mantido após a conclusão da exclusão não contém textos, preferências nem o destino de compartilhamento.

Se a exclusão for interrompida, você poderá tentar novamente. Ela só será concluída depois que os dados tiverem sido removidos do dispositivo com sucesso. Uma falha na exclusão de dados compartilhados pode deixar dados online. Encerrar o acesso compartilhado não significa que os dados tenham sido apagados fisicamente de todos os locais de armazenamento.

## Privacidade de crianças

O aplicativo não coleta intencionalmente dados pessoais de crianças menores de 13 anos.

## Alterações nesta política

Esta Política de Privacidade pode ser atualizada conforme necessário. Mudanças significativas serão anunciadas nesta página.

## Contato

Se tiver dúvidas ou preocupações sobre privacidade, entre em contato pelo e-mail abaixo.

📧 **[techgamelife.net@gmail.com](mailto:techgamelife.net@gmail.com)**
