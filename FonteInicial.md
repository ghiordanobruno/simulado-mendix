# Simulado Mendix Intermediate Developer Certification

## Instruções

Este simulado contém 100 questões de múltipla escolha elaboradas a partir da documentação atual da Mendix, conteúdos associados à preparação para a certificação Intermediate Developer e padrões recorrentes encontrados em study guides, simulados e materiais não oficiais publicados em 2025 e 2026.

Cada questão possui apenas uma alternativa correta.

Os materiais não oficiais foram usados principalmente para identificar incidência de assuntos, estilo de enunciado, pegadinhas e confusões recorrentes. Quando informações desses materiais entram em conflito com a documentação atual, a documentação oficial prevalece.

## Questões

### Questão 1

Você atualiza sua working copy e o Studio Pro detecta que uma propriedade do mesmo widget foi alterada de formas incompatíveis tanto por você quanto na revisão recebida. O que acontece?

A) A alteração local sempre substitui automaticamente a alteração remota.  
B) A revisão remota sempre substitui automaticamente a alteração local.  
C) É gerado um conflito que precisa ser resolvido antes que a combinação das alterações possa ser concluída.  
D) O Studio Pro cria automaticamente uma nova branch para cada versão.

### Questão 2

Qual é o principal propósito do Daily Scrum segundo o Scrum Guide atual?

A) Inspecionar o progresso em direção ao Sprint Goal e adaptar o plano dos Developers.  
B) Demonstrar o Increment aos stakeholders.  
C) Aprovar formalmente todas as User Stories do Sprint.  
D) Fazer com que o Product Owner atribua tarefas aos Developers.

### Questão 3

Em um app que utiliza o Team Server, onde ficam armazenadas as revisões que foram efetivamente enviadas ao repositório de versionamento?

A) Apenas no diretório deployment de cada desenvolvedor.  
B) Apenas no banco de dados local.  
C) No Marketplace.  
D) No repositório do app no Team Server.

### Questão 4

Um desenvolvedor executa Pull/Update enquanto possui alterações locais. Há novas alterações remotas compatíveis com suas mudanças. Qual comportamento é esperado?

A) As diferenças remotas são incorporadas à working copy local, desde que possam ser combinadas.  
B) Todas as alterações locais são descartadas antes do update.  
C) O Studio Pro obriga o desenvolvedor a criar outro app.  
D) As alterações remotas só podem ser recebidas depois que todas as mudanças locais forem excluídas.

### Questão 5

Qual afirmação descreve melhor Story Points em um contexto Agile?

A) São uma técnica de estimativa relativa, mas não são exigidos pelo framework Scrum.  
B) Representam obrigatoriamente horas de desenvolvimento.  
C) São atribuídos exclusivamente pelo Scrum Master.  
D) Substituem o Sprint Goal.

### Questão 6

Em qual evento Scrum o resultado do Sprint é inspecionado junto aos stakeholders e adaptações futuras podem ser discutidas?

A) Daily Scrum  
B) Sprint Review  
C) Sprint Planning  
D) Sprint Retrospective

### Questão 7

Você substituiu um microflow por uma nova implementação, mas deseja manter temporariamente o antigo no projeto sem que ele faça parte da aplicação implantada. Qual recurso é apropriado?

A) Torná-lo uma Rule.  
B) Transformá-lo em nanoflow.  
C) Excluir o documento da aplicação sem apagá-lo imediatamente.  
D) Alterar seu retorno para Empty.

### Questão 8

Um documento foi removido em uma revisão enquanto, em outra linha de desenvolvimento, ele foi modificado de maneira incompatível. Como essa situação é classificada no versionamento?

A) Uma validação de entidade.  
B) Um conflito de versionamento que exige intervenção.  
C) Um erro de XPath.  
D) Um erro de segurança do módulo.

### Questão 9

Qual afirmação descreve corretamente a relação entre User Roles e Module Roles?

A) Um Module Role agrega vários User Roles de aplicações diferentes.  
B) User Roles e Module Roles são nomes diferentes para exatamente o mesmo objeto.  
C) Module Roles somente controlam acesso ao Marketplace.  
D) Um User Role agrega permissões através de Module Roles atribuídos a ele.

### Questão 10

Por que uma equipe pode trabalhar em uma branch separada?

A) Para desenvolver mudanças de forma isolada e posteriormente combiná-las com outra linha de desenvolvimento.  
B) Para criar um banco de dados de produção separado dentro do Studio Pro.  
C) Para impedir qualquer histórico de commits.  
D) Para substituir Entity Access.

### Questão 11

Qual é a principal diferença entre uma entidade persistable e uma non-persistable entity?

A) Somente a non-persistable pode possuir atributos.  
B) A persistable pode ser armazenada no banco de dados, enquanto a non-persistable permanece temporariamente em memória.  
C) A non-persistable sempre é armazenada em uma tabela temporária no banco.  
D) Uma persistable não pode ser usada em microflows.

### Questão 12

Em uma associação one-to-many entre Customer e Order, cada Order pertence a no máximo um Customer e cada Customer pode possuir vários Orders. Qual modelagem representa esse relacionamento de forma natural?

A) Reference Set de Customer para Order com ambos necessariamente owners.  
B) Generalization entre Customer e Order.  
C) Associação many-to-many.  
D) Uma Reference em que o lado "many", Order, registra a referência para Customer.

### Questão 13

O que ocorre se um objeto persistable não satisfizer uma Validation Rule no momento do commit?

A) O Runtime gera um erro de validação.  
B) O atributo é automaticamente removido.  
C) A entidade se transforma em non-persistable.  
D) A regra é ignorada quando o commit ocorre por microflow.

### Questão 14

Um Order pertence a exatamente zero ou um Customer e o usuário precisa escolher o Customer associado em uma página. Qual conceito corresponde a essa seleção de associação única?

A) Reference Selector ou widget equivalente para uma Reference.  
B) Reference Set obrigatoriamente.  
C) Generalization Selector.  
D) Export Mapping.

### Questão 15

Uma entidade Employee pode estar associada simultaneamente a vários Skill, e cada Skill pode pertencer a vários Employee. Qual tipo de associação representa esse caso?

A) Reference  
B) Reference Set, representando many-to-many.  
C) Generalization.  
D) Calculated Association.

### Questão 16

BaseEntity possui uma regra de Entity Access com um XPath restritivo. SpecialEntity é uma especialização de BaseEntity. O que deve ser considerado ao configurar a segurança de SpecialEntity?

A) Access Rules precisam ser configuradas explicitamente para a especialização, pois não são herdadas automaticamente da generalização.  
B) SpecialEntity sempre herda integralmente as Access Rules de BaseEntity.  
C) SpecialEntity nunca pode possuir Entity Access próprio.  
D) A generalização remove a necessidade de Module Roles.

### Questão 17

Você cria um índice composto nos atributos Country e CustomerNumber, nessa ordem. Qual consulta tem maior possibilidade de aproveitar diretamente o início desse índice?

A) Uma consulta filtrada somente por CustomerNumber.  
B) Uma consulta filtrada por Country, ou por Country seguido de CustomerNumber.  
C) Uma consulta Contains em qualquer string da entidade.  
D) Qualquer consulta, independentemente dos atributos utilizados.

### Questão 18

Qual entidade seria uma escolha natural para representar dados temporários montados durante uma operação e que não precisam ser armazenados permanentemente?

A) Persistable Entity obrigatoriamente.  
B) System.User.  
C) External Entity obrigatoriamente.  
D) Non-persistable Entity.

### Questão 19

Você deseja impedir que a exclusão de um Customer exclua automaticamente seus Orders. Qual configuração deve ser revisada?

A) Page Access.  
B) Microflow Access.  
C) O delete behavior da associação.  
D) A Default Language.

### Questão 20

Você precisa armazenar a data em que uma pessoa passou a ocupar determinado cargo e essa informação pertence especificamente ao relacionamento Person-CareerPosition. Qual modelagem costuma representar melhor essa necessidade?

A) Transformar Person em uma enumeração.  
B) Introduzir uma entidade intermediária que represente o relacionamento e contenha a data.  
C) Usar uma Validation Rule em Person sem nova entidade.  
D) Usar apenas um atributo calculado em CareerPosition.

### Questão 21

Como objetos de uma entidade non-persistable normalmente podem ser recuperados depois de criados?

A) Através das referências disponíveis em memória, como associations.  
B) Com qualquer Retrieve from database.  
C) Executando SQL diretamente na tabela da entidade.  
D) Pelo Team Server.

### Questão 22

Você precisa criar uma associação entre uma local persistable entity e uma external entity. Qual deve ser a owner dessa associação?

A) A external entity obrigatoriamente.  
B) A local persistable entity.  
C) Ambas, obrigatoriamente.  
D) Nenhuma das duas.

### Questão 23

Qual é uma boa razão para modelar uma "information entity" entre duas entidades em vez de usar apenas uma associação direta?

A) Porque Mendix não suporta associações diretas.  
B) Porque toda associação precisa ter uma entidade intermediária.  
C) Para evitar qualquer associação no domain model.  
D) Para armazenar atributos que pertencem ao próprio relacionamento.

### Questão 24

Uma entidade possui uma Validation Rule de unicidade para CustomerCode. Qual afirmação é correta?

A) O valor só precisa ser único dentro da página atual.  
B) A regra é apenas visual e não é avaliada no commit.  
C) Validation Rules de unicidade só existem para non-persistable entities.  
D) O valor deve ser diferente dos valores correspondentes nos demais objetos da entidade.

### Questão 25

Uma entidade possui um atributo calculado por microflow. Qual descrição melhor representa esse atributo?

A) Seu valor só pode ser fornecido por REST.  
B) Seu valor é necessariamente armazenado como coluna fixa e nunca recalculado.  
C) Ele só pode existir em external entities.  
D) Seu valor pode ser obtido por lógica definida em um microflow de cálculo.

### Questão 26

Qual afirmação sobre domain models de módulos diferentes é correta?

A) Um módulo não pode utilizar dados definidos em outro módulo.  
B) Cada app possui somente um único domain model global.  
C) Cada módulo possui seu domain model, e os módulos de um app podem trabalhar com dados dos demais módulos conforme as dependências e permissões.  
D) Associations só podem existir dentro do módulo System.

### Questão 27

Em uma associação one-to-many padrão, qual lado normalmente precisa registrar a Reference para preservar a cardinalidade de "um" no outro lado?

A) O lado "one", sempre.  
B) Nenhum lado.  
C) Ambos os lados obrigatoriamente.  
D) O lado "many".

### Questão 28

Ao escolher entre generalization e uma associação one-to-one, qual afirmação é mais adequada?

A) As duas opções são sempre equivalentes e não afetam arquitetura ou desempenho.  
B) Generalization só pode ser usada em System.User.  
C) A escolha deve refletir se existe realmente uma relação "is-a", além das consequências arquiteturais e de desempenho.  
D) Uma associação one-to-one automaticamente herda atributos e event handlers.

### Questão 29

Uma Validation Rule Required é aplicada a um atributo String. O usuário informa apenas espaços. Como esse valor é tratado para a validação Required?

A) Como vazio, portanto pode falhar na validação.  
B) Como valor válido porque possui caracteres.  
C) Como valor booleano false.  
D) Como null somente se o usuário estiver em uma página.

### Questão 30

Qual é uma possível desvantagem de adicionar muitos índices a uma entidade?

A) Impedir completamente Retrieves por XPath.  
B) Converter a entidade em non-persistable.  
C) Desabilitar associações.  
D) Aumentar o custo de operações de alteração e exclusão porque os índices também precisam ser mantidos.

### Questão 31

Qual elemento deve ser usado para deixar uma observação explicativa dentro de um microflow sem alterar sua execução?

A) Decision  
B) Rule  
C) Annotation  
D) Commit

### Questão 32

Um microflow altera vários objetos. Depois, uma atividade falha. O desenvolvedor quer seguir um error flow mantendo as alterações realizadas antes da atividade que falhou. Qual opção corresponde a esse objetivo?

A) Default rollback.  
B) Continue exclusivamente.  
C) Custom without rollback.  
D) Custom with rollback.

### Questão 33

Você modificou uma associação em memória e ainda não executou commit. O próximo passo precisa obter os objetos atualmente associados, incluindo a modificação ainda não persistida. Qual Retrieve é mais adequado?

A) Retrieve by association.  
B) Retrieve from database ignorando a association.  
C) OQL obrigatório.  
D) REST.

### Questão 34

Qual limitação se aplica a Retrieve from database?

A) Só pode recuperar objetos non-persistable.  
B) Só funciona em pages.  
C) A entidade recuperada precisa ser persistable.  
D) Não aceita XPath.

### Questão 35

Um objeto é alterado e committed dentro de um microflow. Mais adiante ocorre um erro e a transação é revertida. O objeto em memória continua contendo os valores modificados e está marcado como unchanged. Por que simplesmente executar Commit novamente nesse mesmo estado pode não regravar as alterações?

A) Porque o Runtime pode não considerar seus atributos alterados após o primeiro commit, embora o banco tenha sido revertido.  
B) Porque um objeto só pode ser committed uma vez durante toda sua existência.  
C) Porque rollback transforma objetos em external entities.  
D) Porque commits dentro de microflows nunca chegam ao banco.

### Questão 36

Qual afirmação descreve uma Rule?

A) Uma Rule é sempre um REST service.  
B) Uma Rule pode alterar qualquer entidade do banco.  
C) Uma Rule só pode retornar FileDocument.  
D) Uma Rule é uma forma restrita de lógica, normalmente usada em decisões, com retorno Boolean ou Enumeration.

### Questão 37

Onde um microflow normalmente é executado?

A) Exclusivamente no navegador.  
B) Exclusivamente no banco de dados.  
C) No Marketplace.  
D) No Mendix Runtime, no lado do servidor.

### Questão 38

Qual cenário favorece diretamente o uso de nanoflow?

A) Uma operação que obrigatoriamente precisa executar Java server-side.  
B) Uma operação que só pode ser executada por Scheduled Event.  
C) Uma operação que depende exclusivamente de uma transação longa no servidor.  
D) Uma lógica que deve executar no dispositivo, inclusive em cenário offline quando suportada pelas ações utilizadas.

### Questão 39

Um usuário não possui acesso direto ao Microflow B. Entretanto, possui acesso ao Microflow A, iniciado pelo cliente, e A chama B como sub-microflow. Como o Allowed roles de B é tratado nessa chamada interna?

A) A aplicação sempre encerra imediatamente a sessão do usuário.  
B) B só roda se for público via REST.  
C) A verificação de Allowed roles é aplicada na entrada iniciada pelo cliente; um microflow pode chamar outro microflow internamente sem essa mesma checagem de chamada do cliente.  
D) Module Roles deixam de existir.

### Questão 40

Qual é o efeito geral da opção Continue em error handling quando aplicável?

A) Todo o microflow é revertido até seu início.  
B) A aplicação é encerrada.  
C) O fluxo continua após o erro mantendo as alterações anteriores fora da atividade que falhou.  
D) Todos os objetos são automaticamente deletados.

### Questão 41

O que a atividade Create Object faz por si só?

A) Cria uma instância; persistência depende da configuração de commit e do contexto.  
B) Sempre cria diretamente uma linha definitiva e independente da transação no banco.  
C) Cria apenas External Entities.  
D) Só pode ser usada em Rules.

### Questão 42

Você edita um objeto persistable que já havia sido committed anteriormente e executa Rollback Object. Qual resultado é esperado?

A) O objeto necessariamente é excluído.  
B) O aplicativo volta para a revisão anterior do Team Server.  
C) O objeto retorna aos valores correspondentes ao último commit.  
D) Todos os objetos da mesma entidade são revertidos.

### Questão 43

Qual consideração é importante ao usar `$currentUser` em microflow expressions?

A) Ele contém sempre dados consultados novamente do banco em cada acesso.  
B) Informações desse objeto podem estar em cache durante a sessão.  
C) Ele só existe em nanoflows offline.  
D) Ele representa o Product Owner.

### Questão 44

Qual é uma vantagem comum de dividir uma lógica extensa em sub-microflows com responsabilidades claras?

A) Eliminar o Runtime.  
B) Transformar persistable entities em NPEs.  
C) Desabilitar transações.  
D) Melhorar reutilização e manutenibilidade.

### Questão 45

Para que serve um microflow parameter?

A) Para definir um índice do banco.  
B) Para substituir Module Roles.  
C) Para configurar somente CSS.  
D) Para fornecer dados de entrada ao microflow.

### Questão 46

Em uma Mendix expression, como um objeto ou variável nomeada normalmente é referenciado?

A) Com `$` seguido de seu nome, como `$Customer`.  
B) Com `#Customer`.  
C) Com `[%Customer%]` em qualquer expressão.  
D) Com `@Customer`.

### Questão 47

Um microflow chama um sistema externo para criar um pedido e depois ocorre um erro que causa rollback da transação Mendix. O que acontece automaticamente com o pedido já criado no sistema externo?

A) O Mendix sempre executa rollback distribuído no sistema externo.  
B) O pedido é excluído automaticamente via HTTP DELETE.  
C) A chamada externa não é automaticamente revertida pela transação Mendix.  
D) O Runtime bloqueia todas as chamadas externas dentro de transações.

### Questão 48

O que significa "commit" para uma non-persistable entity?

A) Inserir uma linha em uma tabela permanente.  
B) Publicar a entidade como OData.  
C) Registrar o estado atual em memória, sem persistir em uma tabela de banco.  
D) Enviar o objeto ao Team Server.

### Questão 49

Ao usar Continue como error handling, o que ocorre com alterações realizadas internamente pela própria atividade que produziu o erro?

A) São sempre mantidas integralmente.  
B) São enviadas ao Team Server.  
C) As alterações internas à atividade que falhou são revertidas, embora alterações anteriores externas à atividade possam ser mantidas.  
D) São convertidas em data snapshot.

### Questão 50

Um microflow deve seguir um caminho quando `$Order/Total > 1000` e outro caso contrário. Qual elemento é mais adequado para essa bifurcação?

A) Annotation  
B) Decision  
C) Commit  
D) Import Mapping

### Questão 51

Qual recurso é adequado quando uma operação deve ser colocada em execução assíncrona controlada pelo Runtime, sem obrigar o usuário a aguardar a conclusão no fluxo interativo?

A) Task Queue.  
B) Reference Selector.  
C) Layout.  
D) Validation Rule.

### Questão 52

Em uma Change Object executada por microflow online, para que serve a opção Refresh in client?

A) Criar automaticamente uma nova entidade.  
B) Fazer commit no Team Server.  
C) Alterar o XPath de Entity Access.  
D) Determinar se os dados relevantes do cliente devem ser atualizados/recarregados após a alteração ou commit conforme o contexto.

### Questão 53

Quais são os tipos de retorno característicos permitidos para uma Rule?

A) Qualquer lista de objetos.  
B) Apenas String.  
C) FileDocument ou Image.  
D) Boolean ou Enumeration.

### Questão 54

Uma aplicação offline precisa executar lógica enquanto não há conexão com o servidor. Qual escolha é normalmente apropriada?

A) Nanoflow com ações compatíveis com o modo offline.  
B) Microflow server-side obrigatório.  
C) Published REST Service.  
D) Scheduled Event.

### Questão 55

Um microflow manipula um recurso global e duas execuções simultâneas poderiam provocar interferência. Qual propriedade pode ser utilizada para impedir execuções concorrentes desse microflow?

A) Default Language.  
B) Page URL.  
C) Disallow concurrent execution.  
D) Association Owner.

### Questão 56

Duas Access Rules diferentes se aplicam ao mesmo Module Role. Uma concede Read e outra concede ReadWrite para determinado membro nas condições aplicáveis. Como as permissões são tratadas?

A) Apenas a primeira regra é usada.  
B) A regra mais restritiva sempre apaga a outra.  
C) Access Rules são aditivas e seus direitos aplicáveis são combinados.  
D) Isso gera erro de consistência obrigatoriamente.

### Questão 57

Quando Production Security está habilitada, qual é a postura geral para acesso que ainda não foi explicitamente concedido?

A) Todos recebem acesso administrativo.  
B) Somente anonymous users recebem acesso.  
C) O acesso precisa ser explicitamente configurado/concedido.  
D) Entity Access é desativado.

### Questão 58

Qual token XPath representa o usuário atualmente autenticado?

A) `[%CurrentUser%]`  
B) `$currentUser` exclusivamente  
C) `[%User%]`  
D) `[%CurrentSessionUserName%]`

### Questão 59

Um botão é ocultado por Conditional Visibility para determinada função de usuário, mas o microflow por trás dele continua permitido para essa função. Qual é a conclusão de segurança correta?

A) O microflow tornou-se inacessível porque o botão não aparece.  
B) Ocultar elementos da UI não substitui Microflow Access e Entity Access.  
C) Conditional Visibility altera automaticamente Module Roles.  
D) A página deixa de existir no servidor.

### Questão 60

Qual diferença importante existe entre Prototype/demo e Production Security?

A) Prototype/demo oferece Entity Access mais restritivo que Production.  
B) Production não verifica microflows.  
C) Prototype/demo não impõe Entity Access completo aos dados da mesma forma que Production.  
D) Não existe diferença.

### Questão 61

Como permitir que visitantes acessem determinadas partes de uma aplicação sem realizar login?

A) Desabilitando permanentemente toda a segurança.  
B) Tornando todos os usuários administradores.  
C) Publicando todo o app como REST.  
D) Habilitando anonymous users e atribuindo uma User Role apropriada e restrita.

### Questão 62

Onde são combinados Module Roles de diferentes módulos para formar as permissões funcionais de um usuário da aplicação?

A) No atributo Name de System.User.  
B) Dentro de cada XPath.  
C) Nos User Roles da aplicação.  
D) No tema Atlas.

### Questão 63

Entity Manager possui uma Access Rule. SeniorManager é uma especialização. Qual afirmação é correta?

A) SeniorManager não pode ter segurança própria.  
B) SeniorManager herda sempre a Access Rule de Manager.  
C) Basta configurar Page Access para proteger os dados.  
D) As Access Rules de SeniorManager devem ser definidas explicitamente.

### Questão 64

Quando o Allowed roles de um microflow é efetivamente usado como controle de entrada?

A) Toda vez que qualquer sub-microflow é chamado por outro microflow.  
B) Somente durante commits.  
C) Somente em Scheduled Events.  
D) Quando o microflow é iniciado pelo cliente para um usuário.

### Questão 65

Um atributo Name possui índice. Qual filtro é explicitamente conhecido por não aproveitar normalmente o ganho desse índice da forma usual?

A) Igualdade por Name.  
B) Pesquisa do tipo Contains.  
C) Restrição pelo primeiro atributo de um índice.  
D) Ordenação compatível.

### Questão 66

Um Retrieve from database não possui XPath Constraint. O que ele tentará recuperar, sujeito à segurança e ao range configurado?

A) Objetos da entidade sem um filtro XPath adicional.  
B) Nenhum objeto.  
C) Apenas o CurrentUser.  
D) Somente objetos criados no mesmo microflow.

### Questão 67

Em um XPath de contexto onde `[%CurrentObject%]` é permitido, o que o token representa?

A) O usuário logado.  
B) O GUID do objeto ativo no contexto.  
C) A data atual.  
D) A branch atual.

### Questão 68

Por que Entity Access deve ser configurado mesmo quando a interface aparentemente impede o usuário de navegar até certos dados?

A) Porque a segurança de dados é aplicada no Runtime, independentemente de controles puramente visuais do cliente.  
B) Porque Entity Access só muda cores da interface.  
C) Porque Page Access sempre é ignorado.  
D) Porque XPath só funciona no navegador.

### Questão 69

Um formulário permite escolher um Product, mas apenas Products pertencentes à Category já selecionada devem aparecer. Qual recurso pode restringir as opções?

A) Uma Annotation.  
B) Uma constraint adequada no seletor, como "Constrained by" quando aplicável.  
C) Um Export Mapping.  
D) Uma branch.

### Questão 70

Em qual nível de segurança o Security Overview completo de Studio Pro está disponível?

A) Off.  
B) Prototype somente.  
C) Demo Users somente.  
D) Production.

### Questão 71

Qual é a diferença conceitual entre Layout e Page Template?

A) Layout define a moldura compartilhada da página; Page Template fornece uma estrutura inicial para criação de páginas.  
B) Layout é um XPath e Page Template é uma Rule.  
C) Page Template controla Entity Access.  
D) Layout só pode ser usado em nanoflows.

### Questão 72

Você possui um cabeçalho customizado usado em 20 páginas e deseja que uma alteração seja refletida em todos esses pontos. Qual recurso é adequado?

A) Duplicar os widgets manualmente em cada página.  
B) Snippet.  
C) Enumeration.  
D) Import Mapping.

### Questão 73

Um Data View usa um microflow como data source. O que esse microflow deve retornar?

A) Um único objeto adequado ao Data View.  
B) Sempre uma lista.  
C) Apenas Boolean.  
D) Nenhum valor.

### Questão 74

Qual data source é comum para um list widget que deve obter uma coleção persistida diretamente da base de dados com constraints?

A) Context exclusivamente.  
B) Annotation.  
C) Database.  
D) Rule.

### Questão 75

Por que um Data View com Microflow data source não é adequado a uma aplicação offline sem acesso ao servidor?

A) Porque Data Views não existem em apps offline.  
B) Porque essa origem implica uma chamada de microflow ao servidor.  
C) Porque microflows são executados em CSS.  
D) Porque somente System.User funciona offline.

### Questão 76

Uma página de edição precisa receber o Order selecionado na página anterior. Qual mecanismo é diretamente apropriado?

A) Passar o objeto como page parameter/context.  
B) Converter Order em Constant.  
C) Salvar o objeto no Team Server.  
D) Criar uma nova User Role.

### Questão 77

Qual tipo de associação é manipulado por um Reference Selector tradicional?

A) Uma associação de valor único, como one-to-one ou o lado apropriado de one-to-many.  
B) Somente many-to-many.  
C) Nenhuma associação.  
D) Generalization.

### Questão 78

Qual widget/conceito clássico corresponde à seleção de múltiplos objetos em uma associação Reference Set?

A) Text Box.  
B) Date Picker.  
C) Reference Set Selector ou equivalente moderno compatível.  
D) Layout Grid.

### Questão 79

Você migra uma aplicação para o React client e percebe que o Reference Selector Dojo antigo não está disponível. Qual interpretação está de acordo com a documentação atual?

A) React client não suporta associações.  
B) Toda associação deve ser removida.  
C) É necessário voltar obrigatoriamente para Mendix 8.  
D) Deve-se migrar para um widget compatível, como Combo Box, conforme o caso.

### Questão 80

Qual afirmação sobre Conditional Visibility é correta do ponto de vista de segurança?

A) Ela substitui Entity Access.  
B) É principalmente um comportamento de interface e não deve ser tratada como barreira de segurança de dados ou lógica.  
C) Ela converte a página em REST.  
D) Ela impede qualquer requisição manual ao Runtime.

### Questão 81

O que acontece quando uma região compartilhada de um Layout é alterada?

A) Somente a primeira página criada com o Layout muda.  
B) As páginas que utilizam esse Layout podem refletir a alteração compartilhada.  
C) O domain model é recriado.  
D) Todos os microflows são excluídos.

### Questão 82

Um Page Template será usado especificamente para gerar páginas New/Edit. Qual requisito estrutural é relevante?

A) Não pode conter Data View.  
B) Precisa obrigatoriamente conter três List Views.  
C) Deve ter um Published REST Service.  
D) Deve possuir exatamente um Data View de nível superior conforme o uso de template New/Edit.

### Questão 83

Para que serve um Import Mapping?

A) Para transformar Mendix objects em CSS.  
B) Para criar branches.  
C) Para configurar User Roles.  
D) Para mapear dados XML ou JSON recebidos para objetos do domain model.

### Questão 84

Para que serve um Export Mapping?

A) Para transformar uma User Role em Module Role.  
B) Para mapear objetos Mendix para uma representação externa como XML ou JSON.  
C) Para fazer rollback.  
D) Para alterar o Theme.

### Questão 85

Qual mecanismo pode ser usado para proteger um Published REST Service Mendix?

A) Apenas esconder seu endereço em uma página.  
B) Configurar métodos de autenticação, como username/password, active session ou autenticação customizada conforme o cenário.  
C) Somente Conditional Visibility.  
D) Apenas Entity Validation.

### Questão 86

Ao chamar uma API REST externa que exige um token no header `Authorization`, onde esse valor pode ser configurado em uma Call REST Service?

A) Somente no Domain Model.  
B) Somente em Page Access.  
C) Em Custom HTTP Headers.  
D) No Theme.

### Questão 87

O que uma External Entity representa em um app consumidor?

A) Uma cópia obrigatoriamente persistida de toda a tabela externa.  
B) Uma representação no domain model de dados disponibilizados por uma fonte/serviço externo compatível.  
C) Um User Role remoto.  
D) Uma branch externa.

### Questão 88

Você alterou uma updatable External Entity e precisa persistir a mudança no sistema que a publica. Qual atividade deve ser usada?

A) Send External Object.  
B) Commit Object.  
C) Add Snapshot of Data.  
D) Export Theme.

### Questão 89

Uma associação é criada entre uma local persistable entity e uma External Entity. Qual restrição de ownership é relevante?

A) A External Entity obrigatoriamente deve ser owner.  
B) Ambas sempre precisam ser owner.  
C) A local persistable entity precisa ser owner.  
D) Associations entre as duas nunca são permitidas.

### Questão 90

Durante um Import Mapping, é necessário atualizar um Customer existente em vez de criar um Customer novo para cada item recebido. Qual possibilidade é oferecida pelo mapping?

A) Import mappings sempre criam novos objetos e nunca podem encontrar existentes.  
B) Configurar como o objeto Mendix será obtido, inclusive localizando um objeto existente ou usando lógica customizada.  
C) Transformar Customer em User Role.  
D) Usar somente CSS.

### Questão 91

Ao gerar automaticamente um REST resource a partir de uma entidade e selecionar operações POST e PATCH, que artefatos são tipicamente necessários para transformar o corpo recebido em objetos Mendix?

A) Apenas Page Templates.  
B) Import mappings associados à representação da mensagem.  
C) Layouts.  
D) Enumerations sem mapping.

### Questão 92

Qual afirmação sobre External Entities updatable é correta?

A) O Save padrão e Commit Object são sempre suficientes.  
B) Elas são automaticamente copiadas para uma tabela local.  
C) Mudanças persistentes devem ser enviadas usando ações específicas de external objects, como Send External Object.  
D) Elas nunca podem ser modificadas.

### Questão 93

Qual é uma função da Default Language de um app?

A) Limitar quais usuários podem fazer login.  
B) Configurar o idioma do banco de dados.  
C) Determinar a linguagem usada pelo código Java.  
D) Servir como idioma usado quando o usuário não possui outro idioma aplicável e como fallback para textos sem tradução.

### Questão 94

Em Language Operations, o que a operação Copy faz?

A) Copia os textos da source language para a destination language sem remover os textos da source.  
B) Remove obrigatoriamente a source language.  
C) Troca as duas línguas.  
D) Apaga todos os textos.

### Questão 95

Qual cenário não costuma obter o benefício esperado de um índice de String conforme a documentação de indexes?

A) Filtro por igualdade no primeiro atributo do índice.  
B) Restrição compatível com os primeiros atributos de um índice composto.  
C) Consultas que utilizam adequadamente os atributos indexados.  
D) Search field configurado com comparação Contains.

### Questão 96

Dentro de um loop com 5.000 objetos, um microflow executa um Retrieve from database individual para obter dados associados para cada item. Qual é a principal preocupação?

A) O Runtime automaticamente transforma todos os Retrieves em um único SELECT em qualquer situação.  
B) Não existe diferença de desempenho entre um Retrieve e milhares deles.  
C) O padrão pode produzir muitas consultas repetidas e deve ser revisto para reduzir acessos ao banco.  
D) O loop converte automaticamente as entidades em non-persistable.

### Questão 97

Um desenvolvedor clona diretamente um repositório Team Server Git usando uma ferramenta Git de terceiros e depois pretende abrir essa clone como se tivesse sido preparada normalmente pelo Studio Pro. Qual afirmação está de acordo com a documentação Mendix?

A) O fluxo suportado é obter/abrir o app pelo Studio Pro, que executa o pós-processamento necessário; clones preparados externamente não são o fluxo suportado.  
B) O uso de Studio Pro para baixar apps Git foi removido.  
C) Todo app precisa ser clonado exclusivamente pelo GitHub Desktop.  
D) Git não é usado pelo Team Server.

### Questão 98

Você fez várias alterações locais ainda não committed e deseja retornar um documento à versão do último commit. Qual funcionalidade é apropriada?

A) Send External Object.  
B) Revert.  
C) Export Mapping.  
D) Add Snapshot of Data.

### Questão 99

Ao criar um novo app moderno no Studio Pro com online services habilitados, qual comportamento é esperado em relação ao version control?

A) Version control não pode ser habilitado durante a criação do app.  
B) O app é criado com repositório remoto/version control habilitado por padrão nesse fluxo.  
C) É necessário instalar SVN manualmente.  
D) Commits só podem existir após a primeira implantação em produção.

### Questão 100

Dois desenvolvedores precisam compartilhar o conteúdo do banco de desenvolvimento local usado pelo app, e não apenas o modelo da aplicação. Qual recurso Mendix foi projetado especificamente para esse caso?

A) Export Mapping.  
B) Criar e versionar um data snapshot do banco de desenvolvimento.  
C) Page Template.  
D) Anonymous Users.

# Gabarito resumido

1. C  
2. A  
3. D  
4. A  
5. A  
6. B  
7. C  
8. B  
9. D  
10. A  
11. B  
12. D  
13. A  
14. A  
15. B  
16. A  
17. B  
18. D  
19. C  
20. B  
21. A  
22. B  
23. D  
24. D  
25. D  
26. C  
27. D  
28. C  
29. A  
30. D  
31. C  
32. C  
33. A  
34. C  
35. A  
36. D  
37. D  
38. D  
39. C  
40. C  
41. A  
42. C  
43. B  
44. D  
45. D  
46. A  
47. C  
48. C  
49. C  
50. B  
51. A  
52. D  
53. D  
54. A  
55. C  
56. C  
57. C  
58. A  
59. B  
60. C  
61. D  
62. C  
63. D  
64. D  
65. B  
66. A  
67. B  
68. A  
69. B  
70. D  
71. A  
72. B  
73. A  
74. C  
75. B  
76. A  
77. A  
78. C  
79. D  
80. B  
81. B  
82. D  
83. D  
84. B  
85. B  
86. C  
87. B  
88. A  
89. C  
90. B  
91. B  
92. C  
93. D  
94. A  
95. D  
96. C  
97. A  
98. B  
99. B  
100. B

# Gabarito comentado

## Questão 1

Resposta correta: C

Dificuldade: Médio

Tema: Version Control - Conflicts

Confiança: Alta

Explicação: Um conflito ocorre quando alterações em duas versões não podem ser combinadas automaticamente. Alterações incompatíveis na mesma propriedade são um exemplo típico.

Por que A está errada: mudanças locais não possuem precedência absoluta.

Por que B está errada: alterações remotas também não substituem automaticamente as locais.

Por que C está correta: o conflito exige intervenção do desenvolvedor.

Por que D está errada: conflito não cria automaticamente uma branch.

Pegadinha da questão: confundir update/pull com overwrite.

O que preciso saber para a prova: working copy, pull/update, merge e conflito são conceitos distintos.

Fonte principal: "Version Control", Mendix Documentation, Mendix, documentação atualizada em 2025-2026; "Using Version Control in Studio Pro", Mendix Documentation, Mendix, 2026; materiais Docsity recentes repetem conflitos como tópico recorrente.

## Questão 2

Resposta correta: A

Dificuldade: Fácil

Tema: Agile/Scrum - Daily Scrum

Confiança: Alta

Explicação: O Daily Scrum existe para os Developers inspecionarem o progresso em direção ao Sprint Goal e adaptarem seu plano de trabalho.

Por que A está correta: corresponde ao propósito atual do evento.

Por que B está errada: isso pertence principalmente ao Sprint Review.

Por que C está errada: não há aprovação formal de todas as User Stories no Daily.

Por que D está errada: o Product Owner não distribui tarefas dessa maneira no Scrum.

Pegadinha: materiais antigos frequentemente descrevem o Daily como uma simples reunião de status.

O que preciso saber: propósito dos eventos é mais importante que decorar um roteiro de perguntas.

Fontes: "The Scrum Guide", Ken Schwaber e Jeff Sutherland, novembro de 2020; página oficial de download do Scrum Guide; study guides Mendix que incluem Agile/Scrum.

## Questão 3

Resposta correta: D

Dificuldade: Médio

Tema: Version Control - Team Server

Confiança: Alta

Explicação: O Team Server armazena as versões committed dos apps Mendix no repositório correspondente.

A está errada porque deployment é diretório local de execução.

B está errada porque o banco local não é repositório de modelo.

C está errada porque Marketplace distribui componentes, não revisões do app.

D está correta.

Pegadinha: confundir banco local, working copy e repository.

Fontes: "Team Server", Mendix Documentation, Mendix, 16 julho 2026; "Version Control", Mendix Documentation; "Using Version Control in Studio Pro", Mendix Documentation.

## Questão 4

Resposta correta: A

Dificuldade: Difícil

Tema: Version Control - Pull/Update

Confiança: Alta

Explicação: Pull obtém a revisão mais recente da linha de desenvolvimento e combina as diferenças com a working copy. Quando não há incompatibilidade, mudanças locais podem permanecer e as alterações recebidas são integradas.

B está errada porque as alterações locais não são descartadas automaticamente.

C está errada porque não é necessário recriar o app.

D está errada porque alterações locais e remotas podem ser combinadas.

A está correta.

Pegadinha: tratar Pull como uma simples substituição do diretório local.

Fontes: "Version Control", Mendix Documentation; "Using Version Control in Studio Pro", Mendix Documentation; "Version Control FAQ", Mendix Documentation.

## Questão 5

Resposta correta: A

Dificuldade: Médio

Tema: Agile - Estimation

Confiança: Alta

Explicação: Story Points são uma técnica de estimativa relativa amplamente utilizada, mas o Scrum Guide não prescreve essa técnica específica.

B está errada porque Story Points não equivalem obrigatoriamente a horas.

C está errada porque a estimativa não pertence exclusivamente ao Scrum Master.

D está errada porque Sprint Goal e estimativa possuem finalidades diferentes.

Pegadinha: dumps Mendix antigos frequentemente apresentam Story Points como parte obrigatória do Scrum.

Divergência encontrada: alguns materiais não oficiais simplificam Story Points como "medida da complexidade". Isso pode ser útil como aproximação, mas não significa que Scrum obrigue seu uso.

Fontes: Scrum Guide, Schwaber e Sutherland, 2020; Scrum.org, "Myth 9: Story Points are Required in Scrum"; Docsity Intermediate Study Guide.

## Questão 6

Resposta correta: B

Dificuldade: Fácil

Tema: Scrum - Sprint Review

Confiança: Alta

Explicação: No Sprint Review, Scrum Team e stakeholders inspecionam o resultado do Sprint e discutem futuras adaptações.

A é Daily Scrum.

B está correta.

C ocorre antes do trabalho do Sprint.

D foca melhoria de qualidade e eficácia do próprio time e de seu processo.

Fontes: Scrum Guide, Schwaber e Sutherland, 2020; Scrum Guides official download; materiais Intermediate com Agile.

## Questão 7

Resposta correta: C

Dificuldade: Médio

Tema: Studio Pro - Excluded Documents

Confiança: Alta

Explicação: Documentos excluídos permanecem no projeto, mas são tratados pelo Studio Pro como não fazendo parte da aplicação implantada.

A não preserva a implementação com o mesmo comportamento.

B muda o tipo de lógica.

C está correta.

D altera apenas o retorno.

Pegadinha: "exclude" não significa "delete".

Questão inspirada em padrões recorrentes de materiais de preparação não oficiais.

Fontes: "General Development Best Practices", Mendix Documentation, Mendix, 2026; Docsity Real Exam 2026; Docsity Study Guide 2025/2026.

## Questão 8

Resposta correta: B

Dificuldade: Difícil

Tema: Version Control - Conflict

Confiança: Alta

Explicação: Alterar um documento em uma linha enquanto ele é movido ou excluído em outra é um exemplo documentado de situação capaz de provocar conflito.

B é correta.

A, C e D pertencem a mecanismos totalmente diferentes.

Pegadinha: conflitos podem surgir não apenas de "modify-modify", mas de alterações estruturais incompatíveis.

Fontes: "Version Control", Mendix Documentation; "Using Version Control in Studio Pro"; Docsity Intermediate Study Guide.

## Questão 9

Resposta correta: D

Dificuldade: Fácil

Tema: Security - Roles

Confiança: Alta

Explicação: Module Roles encapsulam permissões dentro de um módulo. User Roles da aplicação agregam Module Roles dos módulos.

A inverte a relação.

B ignora a diferença entre escopo de aplicação e módulo.

C é falsa.

D está correta.

Fontes: "Module Security", Mendix Documentation, 2025; "Security", Mendix Documentation; "Security Overview", Mendix Documentation.

## Questão 10

Resposta correta: A

Dificuldade: Médio

Tema: Version Control - Branches

Confiança: Alta

Explicação: Branches permitem linhas de desenvolvimento paralelas que podem posteriormente ser merged.

A está correta.

B confunde source control com banco de dados.

C contradiz a própria finalidade do version control.

D não possui relação com Entity Access.

Fontes: "Version Control", Mendix Documentation; "Using Version Control in Studio Pro"; "Team Server".

## Questão 11

Resposta correta: B

Dificuldade: Médio

Tema: Domain Model - Persistability

Confiança: Alta

Explicação: Persistable entities possuem representação persistente no banco. NPEs ficam em runtime memory e não possuem tabela persistente própria.

B está correta.

A, C e D contradizem o modelo de persistabilidade.

Questão inspirada em padrão recorrente de study guides.

Fontes: "Persistability", Mendix Documentation; "Data in the Domain Model", Mendix Documentation; Docsity Intermediate Study Guide 4, 2026.

## Questão 12

Resposta correta: D

Dificuldade: Difícil

Tema: Domain Model - Association Ownership

Confiança: Alta

Explicação: Em one-to-many padrão, cada objeto do lado many referencia no máximo um objeto do lado one. Por isso a associação é naturalmente registrada no lado many.

A descreve outra cardinalidade.

B significa herança, não relacionamento Customer-Order.

C permite múltiplos Customers por Order.

D está correta.

Fontes: "Association Properties", Mendix Documentation; "Association Tab Properties", Mendix Documentation; "Associations", Mendix Documentation.

## Questão 13

Resposta correta: A

Dificuldade: Fácil

Tema: Domain Model - Validation Rules

Confiança: Alta

Explicação: Validation Rules são avaliadas quando objetos persistable são committed. Uma violação gera validation error.

A está correta.

B não ocorre.

C não ocorre.

D é falsa: commits por microflow também podem disparar validation error.

Fontes: "Validation Rules", Mendix Documentation; "Persistability", Mendix Documentation; "Data in the Domain Model".

## Questão 14

Resposta correta: A

Dificuldade: Médio

Tema: Domain Model/UI - Reference

Confiança: Alta

Explicação: Uma Reference representa zero ou um objeto associado. Um selector de referência ou widget moderno equivalente permite escolher esse objeto.

B corresponde a múltiplas referências.

C não existe como seletor dessa natureza.

D é integração.

Fontes: "Reference Selector", Mendix Documentation; "Association Tab Properties"; "Association Properties".

## Questão 15

Resposta correta: B

Dificuldade: Médio

Tema: Domain Model - Reference Set

Confiança: Alta

Explicação: Many-to-many utiliza Reference Set.

A representa associação de valor único do owner.

B está correta.

C representa herança.

D não é um tipo de associação Mendix.

Fontes: "Association Tab Properties"; "Association Properties"; "Input Reference Set Selector".

## Questão 16

Resposta correta: A

Dificuldade: Difícil

Tema: Security - Generalization

Confiança: Alta

Explicação: Access Rules não são herdadas da generalization. Cada entidade precisa ter sua segurança configurada explicitamente.

A está correta.

B é precisamente a pegadinha.

C é falsa.

D é falsa.

O que preciso saber: herança de atributos e comportamento não significa herança automática de Entity Access.

Fontes: "Access Rules", Mendix Documentation, 22 junho 2026; "Security", Mendix Documentation; "Generalization vs One-to-One Associations".

## Questão 17

Resposta correta: B

Dificuldade: Médio

Tema: Performance - Indexes

Confiança: Alta

Explicação: Índices compostos são ordenados. Um índice Country, CustomerNumber pode ajudar restrições que começam por Country e, idealmente, seguem a mesma ordem.

A pula o primeiro atributo.

C possui limitação explícita para Contains.

D é falsa.

Fontes: "Indexes", Mendix Documentation; "General Development Best Practices"; "XPath Constraint Functions".

## Questão 18

Resposta correta: D

Dificuldade: Fácil

Tema: Domain Model - NPE

Confiança: Alta

Explicação: Dados temporários que não precisam persistir são um caso típico de NPE.

D está correta.

As demais opções impõem persistência ou uma semântica diferente.

Fontes: "Persistability"; "Data in the Domain Model"; "Entities".

## Questão 19

Resposta correta: C

Dificuldade: Médio

Tema: Domain Model - Delete Behavior

Confiança: Alta

Explicação: O comportamento ao excluir objetos associados é configurado na associação.

A e B tratam autorização.

C está correta.

D é localização.

Fontes: "Delete Object(s)", Mendix Documentation; "Configuring a Domain Model"; "Association Properties".

## Questão 20

Resposta correta: B

Dificuldade: Difícil

Tema: Domain Modeling - Information Entity

Confiança: Alta

Explicação: Quando o próprio relacionamento precisa carregar atributos, uma entidade intermediária é frequentemente a modelagem correta.

A elimina a natureza do objeto.

C não armazena informações sobre cada relacionamento.

D coloca a informação na entidade errada.

B está correta.

Questão inspirada em padrões recorrentes de materiais não oficiais.

Fontes: "Configuring a Domain Model"; "Associations"; demo Intermediate encontrado em materiais de preparação.

## Questão 21

Resposta correta: A

Dificuldade: Médio

Tema: Domain Model - NPE Retrieval

Confiança: Alta

Explicação: NPEs não possuem tabela. Por isso, não podem ser recuperadas com Retrieve from database. Associations em memória são a forma fundamental de reencontrar esses objetos.

A está correta.

B e C exigiriam persistência.

D é version control.

Fontes: "Persistability"; "Retrieve Object(s)"; "Data in the Domain Model".

## Questão 22

Resposta correta: B

Dificuldade: Fácil

Tema: External Entities - Associations

Confiança: Alta

Explicação: Para associations entre uma entidade externa e uma entidade local persistable, a local persistable precisa ser owner.

Fontes: "Consumed OData Services"; "External Entities"; "Association Tab Properties".

## Questão 23

Resposta correta: D

Dificuldade: Médio

Tema: Domain Modeling

Confiança: Alta

Explicação: A entidade intermediária torna possível armazenar dados do relacionamento, como data de início, função, quantidade ou status.

D está correta.

As demais alternativas atribuem restrições que não existem.

Fontes: "Configuring a Domain Model"; "Associations"; material Intermediate Demo.

## Questão 24

Resposta correta: D

Dificuldade: Difícil

Tema: Validation Rules - Unique

Confiança: Alta

Explicação: Unique exige que o valor do atributo seja diferente do valor correspondente nos demais objetos da entidade.

A limita incorretamente a página.

B é falsa.

C é falsa porque Validation Rules são para persistable entities.

D está correta.

Fontes: "Validation Rules"; "Persistability"; "Entities".

## Questão 25

Resposta correta: D

Dificuldade: Médio

Tema: Domain Model - Calculated Attributes

Confiança: Alta

Explicação: Atributos podem ter calculated values obtidos via microflow.

D está correta.

A, B e C impõem limitações inexistentes.

Fontes: "Domain Model in the Mendix Metamodel"; "Data in the Domain Model"; "Microflows".

## Questão 26

Resposta correta: C

Dificuldade: Médio

Tema: Architecture - Modules

Confiança: Alta

Explicação: Cada módulo possui domain model próprio, mas os módulos do app podem utilizar entidades definidas em outros módulos.

C está correta.

A e B contradizem a arquitetura Mendix.

D é falsa.

Fontes: "Data in the Domain Model"; "Configuring a Domain Model"; "App".

## Questão 27

Resposta correta: D

Dificuldade: Fácil

Tema: Domain Model - Cardinality

Confiança: Alta

Explicação: O lado many registra a reference para o objeto do lado one no modelo one-to-many padrão.

Fontes: "Association Properties"; "Association Tab Properties"; "Associations".

## Questão 28

Resposta correta: C

Dificuldade: Difícil

Tema: Domain Model - Generalization

Confiança: Alta

Explicação: Generalization representa um relacionamento "is-a". One-to-one representa objetos distintos relacionados. A escolha influencia arquitetura e pode ter consequências de desempenho.

A é falsa.

B é falsa.

C está correta.

D confunde association com inheritance.

Fontes: "Generalization vs One-to-One Associations"; "Data in the Domain Model"; "Associations".

## Questão 29

Resposta correta: A

Dificuldade: Médio

Tema: Validation Rules

Confiança: Alta

Explicação: Para Required, uma String contendo somente whitespace é considerada vazia.

A está correta.

B é uma pegadinha comum.

Fontes: "Validation Rules"; "Persistability"; "Domain Model".

## Questão 30

Resposta correta: D

Dificuldade: Médio

Tema: Performance - Indexes

Confiança: Alta

Explicação: Índices aceleram determinados Retrieves, mas aumentam o trabalho necessário para manter dados durante updates/deletes.

D está correta.

Fontes: "Indexes"; "General Development Best Practices"; "Data in the Domain Model".

## Questão 31

Resposta correta: C

Dificuldade: Fácil

Tema: Microflows - Annotation

Confiança: Alta

Explicação: Annotation é especificamente destinada a comentários explicativos no flow.

A executa bifurcação.

B encapsula decisão reutilizável.

C está correta.

D persiste mudanças.

Questão inspirada em padrão recorrente de dumps.

Fontes: "Annotation", Mendix Documentation; "Microflows", Mendix Documentation; Docsity Real Exam 2026.

## Questão 32

Resposta correta: C

Dificuldade: Difícil

Tema: Microflows - Error Handling

Confiança: Alta

Explicação: Custom without rollback segue um error flow sem reverter as alterações anteriores ao erro.

A reverte.

B ignora o erro e prossegue pelo fluxo normal.

C está correta.

D reverte antes de seguir o error flow.

Fontes: "Error Handling in Microflows", Mendix Documentation, 21 abril 2026; versão 9 do mesmo documento; "Microflows".

## Questão 33

Resposta correta: A

Dificuldade: Médio

Tema: Microflows - Retrieve

Confiança: Alta

Explicação: Retrieve by association consegue considerar associations alteradas em memória e ainda não committed.

B busca o estado do banco e não é a escolha adequada para esse objetivo.

A está correta.

Fontes: "Retrieve Object(s)", Mendix Documentation, 27 março 2026; "Change Object"; "Commit Object(s)".

## Questão 34

Resposta correta: C

Dificuldade: Médio

Tema: Microflows - Retrieve

Confiança: Alta

Explicação: Retrieve from database é aplicável a persistable objects.

A inverte a regra.

B é falsa.

C está correta.

D é falsa, pois o retrieve pode possuir XPath Constraint.

Fontes: "Retrieve Object(s)"; "Persistability"; "XPath Constraints".

## Questão 35

Resposta correta: A

Dificuldade: Difícil

Tema: Transactions - Commit/Rollback

Confiança: Alta

Explicação: Após um commit, o objeto em memória é marcado como unchanged. Se a transação posteriormente for revertida, o banco volta ao savepoint, mas o objeto em memória pode continuar marcado como unchanged. Um commit posterior pode portanto não escrever aqueles atributos novamente.

A descreve a situação documentada.

B, C e D são falsas.

Pegadinha importante para prova: Commit não equivale a "transação definitivamente encerrada".

Fontes: "Commit Object(s)", Mendix Documentation, 2026; "Error Handling in Microflows"; "Rollback Object".

## Questão 36

Resposta correta: D

Dificuldade: Fácil

Tema: Rules

Confiança: Alta

Explicação: Rules são lógica restrita destinada a decisões reutilizáveis e retornam Boolean ou Enumeration.

A, B e C contradizem suas limitações.

Questão inspirada em dumps recentes.

Fontes: "Rules", Mendix Documentation, 18 agosto 2025; versão Mendix 9; Docsity Real Exam.

## Questão 37

Resposta correta: D

Dificuldade: Médio

Tema: Microflow vs Nanoflow

Confiança: Alta

Explicação: Microflows executam no Mendix Runtime server-side.

D está correta.

Nanoflows, por contraste, executam no client.

Fontes: "Microflows and Nanoflows", Mendix Documentation, 18 março 2026; "Microflows"; versão Mendix 10.

## Questão 38

Resposta correta: D

Dificuldade: Médio

Tema: Nanoflows - Offline

Confiança: Alta

Explicação: Nanoflows executam no dispositivo/browser e podem ser usados em apps offline, respeitando as limitações das ações empregadas.

A, B e C são cenários predominantemente server-side.

Fontes: "Microflows and Nanoflows"; "Microflows"; "Data Sources".

## Questão 39

Resposta correta: C

Dificuldade: Difícil

Tema: Security - Microflow Access

Confiança: Alta

Explicação: Allowed roles é verificado quando o microflow é executado pelo cliente. Uma chamada de microflow para outro microflow não repete essa verificação do mesmo modo.

C está correta.

Isso não significa que Entity Access deixe de existir quando aplicável.

Fontes: "Module Security"; "Microflow Properties"; "Security".

## Questão 40

Resposta correta: C

Dificuldade: Médio

Tema: Error Handling - Continue

Confiança: Alta

Explicação: Continue permite prosseguir como se o erro não tivesse interrompido o fluxo, mantendo alterações anteriores fora da atividade que falhou.

A descreve rollback.

B e D são falsas.

Fontes: "Error Handling in Microflows", 2026; versão Mendix 9; "Microflows".

## Questão 41

Resposta correta: A

Dificuldade: Fácil

Tema: Microflows - Create Object

Confiança: Alta

Explicação: Create Object instancia um objeto e possui configuração relacionada a commit. Criar e persistir são conceitos que devem ser distinguidos.

A está correta.

Fontes: "Create Object", Mendix Documentation; "Persistability"; "Commit Object(s)".

## Questão 42

Resposta correta: C

Dificuldade: Médio

Tema: Microflows - Rollback Object

Confiança: Alta

Explicação: Para objeto existente, Rollback Object restaura valores correspondentes ao último commit. Objetos novos podem ter comportamento diferente e ser removidos.

C está correta.

A não vale para todo objeto.

B refere-se a version control.

D amplia o escopo incorretamente.

Fontes: "Rollback Object"; "Commit Object(s)"; "Error Handling in Microflows".

## Questão 43

Resposta correta: B

Dificuldade: Difícil

Tema: Expressions - Current User

Confiança: Alta

Explicação: `$currentUser` é System.User da sessão atual, mas seus dados são cacheados por razões de performance.

B está correta.

Se for necessário um valor que mudou durante a sessão, pode ser necessário recuperar dados atuais do banco.

Fontes: "Expressions", Mendix Documentation; "XPath Keywords and System Variables"; "Retrieve Object(s)".

## Questão 44

Resposta correta: D

Dificuldade: Médio

Tema: Microflows - Maintainability

Confiança: Alta

Explicação: Sub-microflows reduzem duplicação e permitem separar responsabilidades, melhorando reutilização e manutenção.

D está correta.

Questão inspirada em padrão recorrente de dumps.

Fontes: "Microflows"; "Call Microflow"; Docsity Real Exam 2026.

## Questão 45

Resposta correta: D

Dificuldade: Médio

Tema: Microflows - Parameters

Confiança: Alta

Explicação: Parameters representam os dados de entrada usados pela lógica.

D está correta.

A, B e C pertencem a conceitos diferentes.

Fontes: "Microflows"; "Expressions"; "Call Microflow".

## Questão 46

Resposta correta: A

Dificuldade: Fácil

Tema: Expressions

Confiança: Alta

Explicação: Variáveis, objetos e listas são referenciados com `$`, como `$Customer`.

A está correta.

`[%...%]` é uma sintaxe associada a tokens em determinados contextos, não a variáveis comuns.

Fontes: "Expressions"; "XPath Keywords and System Variables"; "Microflows".

## Questão 47

Resposta correta: C

Dificuldade: Difícil

Tema: Transactions - External Systems

Confiança: Alta

Explicação: Rollback Mendix reverte mudanças de dados sob a transação Mendix, mas não desfaz automaticamente efeitos já realizados em sistemas externos.

C está correta.

É necessário implementar compensação quando a integração exigir esse comportamento.

Fontes: "Error Handling in Microflows"; "Call REST Service"; "Consumed REST Service".

## Questão 48

Resposta correta: C

Dificuldade: Médio

Tema: NPE - Commit

Confiança: Alta

Explicação: NPE não possui tabela. Commit registra seu estado em memória para que operações como rollback tenham uma referência de estado.

C está correta.

Fontes: "Persistability"; "Rollback Object"; "Data in the Domain Model".

## Questão 49

Resposta correta: C

Dificuldade: Médio

Tema: Error Handling - Continue

Confiança: Alta

Explicação: Alterações realizadas dentro da atividade que realmente retorna o erro são revertidas. Alterações anteriores externas à atividade podem ser mantidas no cenário Continue.

C está correta.

Fontes: "Error Handling in Microflows", Mendix Documentation; "Commit Object(s)"; "Rollback Object".

## Questão 50

Resposta correta: B

Dificuldade: Médio

Tema: Microflows - Decision

Confiança: Alta

Explicação: Decision é o elemento destinado a escolher rotas conforme expressão ou regra.

B está correta.

A apenas documenta.

C persiste.

D transforma dados.

Fontes: "Microflows"; "Rules"; "Application Logic".

## Questão 51

Resposta correta: A

Dificuldade: Fácil

Tema: Task Queue

Confiança: Alta

Explicação: Task Queue permite enfileirar lógica server-side para execução assíncrona e controlar tarefas ativas.

A está correta.

Fontes: "Resources", Mendix Documentation; "Application Logic"; "Microflows".

## Questão 52

Resposta correta: D

Dificuldade: Médio

Tema: Change Object - Refresh

Confiança: Alta

Explicação: Refresh in client controla atualização/reload de dados relevantes do client em contextos suportados.

D está correta.

Não corresponde a version control, segurança ou criação de entidade.

Fontes: "Change Object"; "Create Object"; "Data Sources".

## Questão 53

Resposta correta: D

Dificuldade: Médio

Tema: Rules

Confiança: Alta

Explicação: Uma Rule retorna Boolean ou Enumeration.

D está correta.

Fontes: "Rules"; versão Mendix 9 de Rules; "Resources".

## Questão 54

Resposta correta: A

Dificuldade: Médio

Tema: Nanoflows - Offline

Confiança: Alta

Explicação: Nanoflow é a opção prevista para lógica client-side/offline, desde que suas atividades sejam compatíveis.

A está correta.

Microflows exigem Runtime server-side.

Fontes: "Microflows and Nanoflows"; "Microflows"; "Data Sources".

## Questão 55

Resposta correta: C

Dificuldade: Difícil

Tema: Microflow Properties - Concurrent Execution

Confiança: Alta

Explicação: A propriedade Disallow pode impedir que o mesmo microflow seja executado concorrentemente.

C está correta.

A, B e D não tratam concorrência.

Fontes: "Microflow Properties", Mendix Documentation, 2026; "Microflows"; "Application Logic".

## Questão 56

Resposta correta: C

Dificuldade: Médio

Tema: Entity Access

Confiança: Alta

Explicação: Access Rules são aditivas. Quando várias se aplicam, os direitos concedidos por elas são combinados.

C está correta.

A e B descrevem comportamentos inexistentes.

D não é erro de consistência por si só.

Fontes: "Access Rules", Mendix Documentation, junho 2026; "Security Overview"; "Security".

## Questão 57

Resposta correta: C

Dificuldade: Fácil

Tema: Production Security

Confiança: Alta

Explicação: Com Production Security, é necessário configurar explicitamente acesso a páginas, entidades e lógica conforme o caso.

C está correta.

A, B e D são falsas.

Fontes: "App Security", Mendix Documentation, agosto 2026; "Security"; "Security Overview".

## Questão 58

Resposta correta: A

Dificuldade: Médio

Tema: XPath - Tokens

Confiança: Alta

Explicação: `[%CurrentUser%]` é o token XPath que representa o GUID do usuário atual.

A está correta.

`$currentUser` existe em microflow expressions, mas a pergunta especifica token XPath.

Pegadinha: diferença entre expression syntax e XPath tokens.

Fontes: "XPath Keywords and System Variables"; "Expressions"; "Defining Access Rules Using XPath".

## Questão 59

Resposta correta: B

Dificuldade: Difícil

Tema: Security - UI vs Runtime

Confiança: Alta

Explicação: Visibility não é security. Usuários não devem obter acesso a lógica ou dados simplesmente porque um controle visual foi escondido.

B está correta.

A é o erro de segurança clássico.

Fontes: "Frequently Asked Questions - Security", Mendix Documentation; "Module Security"; "Best Practices for App Security".

## Questão 60

Resposta correta: C

Dificuldade: Médio

Tema: Security Levels

Confiança: Alta

Explicação: Prototype/demo aplica autenticação e document access, mas não fornece o nível completo de Entity Access de Production.

C está correta.

Fontes: "App Security", agosto 2026; "Security"; "Security Overview".

## Questão 61

Resposta correta: D

Dificuldade: Médio

Tema: Anonymous Users

Confiança: Alta

Explicação: Anonymous users permitem acesso sem login, associado a uma User Role que deve ser cuidadosamente restrita.

D está correta.

A seria insegura.

B é excessivo.

C não transforma a aplicação comum em acesso anônimo.

Fontes: "Anonymous Users", Mendix Documentation, maio 2026; "App Security"; "Best Practices for App Security".

## Questão 62

Resposta correta: C

Dificuldade: Fácil

Tema: User Roles

Confiança: Alta

Explicação: User Role é a camada de aplicação que agrupa Module Roles.

C está correta.

Fontes: "Module Security"; "Security"; "Security Overview".

## Questão 63

Resposta correta: D

Dificuldade: Difícil

Tema: Generalization - Security

Confiança: Alta

Explicação: A segurança da entidade especializada deve ser explicitamente configurada. Access Rules não são herdadas.

D está correta.

A, B e C são falsas.

Fontes: "Access Rules"; "Security"; "Generalization vs One-to-One Associations".

## Questão 64

Resposta correta: D

Dificuldade: Médio

Tema: Microflow Access

Confiança: Alta

Explicação: Allowed roles é checado quando o usuário chama o microflow a partir do client.

D está correta.

Uma chamada de microflow para sub-microflow não usa essa mesma barreira como entrada de client.

Fontes: "Module Security"; "Microflow Properties"; "Security Overview".

## Questão 65

Resposta correta: B

Dificuldade: Médio

Tema: XPath Performance - Indexes

Confiança: Alta

Explicação: A documentação de Indexes observa explicitamente que search fields configurados com Contains não aproveitam o ganho do índice como pesquisas indexáveis comuns.

B está correta.

Fontes: "Indexes"; "XPath Constraint Functions"; "General Development Best Practices".

## Questão 66

Resposta correta: A

Dificuldade: Médio

Tema: XPath - Retrieve

Confiança: Alta

Explicação: Sem XPath Constraint, Retrieve from database não possui esse filtro adicional. Outros mecanismos, como entity access e range, ainda podem limitar o resultado.

A está correta.

Fontes: "Retrieve Object(s)"; "Access Rules"; "Defining Access Rules Using XPath".

## Questão 67

Resposta correta: B

Dificuldade: Difícil

Tema: XPath Tokens

Confiança: Alta

Explicação: `[%CurrentObject%]` representa o GUID do objeto ativo quando esse contexto existe.

B está correta.

Fontes: "XPath Keywords and System Variables"; "Filtering Data on an Overview Page Using XPath"; "Defining Access Rules Using XPath".

## Questão 68

Resposta correta: A

Dificuldade: Fácil

Tema: Security - Entity Access

Confiança: Alta

Explicação: Entity Access é aplicado pelo Runtime. Por isso, manipular a interface do navegador não deve dar acesso a dados que o usuário não possui autorização para ler.

A está correta.

Fontes: "Frequently Asked Questions - Security"; "Access Rules"; "Security".

## Questão 69

Resposta correta: B

Dificuldade: Médio

Tema: UI - Reference Selector

Confiança: Alta

Explicação: Selectors podem limitar opções de associação por constraints, incluindo "Constrained by" em cenários suportados.

B está correta.

Fontes: "Reference Selector"; "Association Tab Properties"; "Data Sources".

## Questão 70

Resposta correta: D

Dificuldade: Médio

Tema: Security Overview

Confiança: Alta

Explicação: O Security Overview é disponibilizado quando o app usa Production Security.

D está correta.

Fontes: "Security Overview", agosto 2026; "App Security"; "Security".

## Questão 71

Resposta correta: A

Dificuldade: Difícil

Tema: Pages - Layouts/Templates

Confiança: Alta

Explicação: Layout é o frame compartilhado da página. Page Template é o ponto inicial usado para criar uma nova página com conteúdo estrutural predefinido.

A está correta.

Fontes: "Pages"; "Page Template"; "Snippet".

## Questão 72

Resposta correta: B

Dificuldade: Médio

Tema: Pages - Snippets

Confiança: Alta

Explicação: Snippet representa uma interface reutilizável. Alterações no snippet são refletidas nos locais que o utilizam.

B está correta.

Fontes: "Snippet"; "Pages"; "Page Template".

## Questão 73

Resposta correta: A

Dificuldade: Médio

Tema: Data View

Confiança: Alta

Explicação: Data View trabalha com um objeto. Um microflow usado como data source deve retornar um objeto apropriado, não uma lista.

A está correta.

Fontes: "Data Sources"; "Pages"; "Microflows".

## Questão 74

Resposta correta: C

Dificuldade: Fácil

Tema: List Widgets - Data Source

Confiança: Alta

Explicação: Data source Database é uma opção típica para list widgets com dados persistidos e constraints.

C está correta.

Fontes: "Data Sources"; "Filtering Data on an Overview Page Using XPath"; "Pages".

## Questão 75

Resposta correta: B

Dificuldade: Difícil

Tema: Offline Pages

Confiança: Alta

Explicação: Microflow data source exige chamada server-side, portanto não funciona como fonte disponível sem conexão em um app offline.

B está correta.

Fontes: "Data Sources"; "Microflows and Nanoflows"; "Microflows".

## Questão 76

Resposta correta: A

Dificuldade: Médio

Tema: Pages - Context

Confiança: Alta

Explicação: Objetos podem ser enviados a uma página e usados pelo Data View através de page parameter/context.

A está correta.

Fontes: "Pages"; "Data Sources"; "Page Template".

## Questão 77

Resposta correta: A

Dificuldade: Médio

Tema: Reference Selector

Confiança: Alta

Explicação: Reference Selector tradicional trabalha com associação de valor singular.

A está correta.

B corresponde a Reference Set.

Fontes: "Reference Selector"; "Association Tab Properties"; "Association Properties".

## Questão 78

Resposta correta: C

Dificuldade: Médio

Tema: Reference Set Selector

Confiança: Alta

Explicação: Reference Set corresponde a múltiplos objetos associados. O antigo Reference Set Selector/Input Reference Set Selector implementa esse padrão, enquanto versões modernas podem usar widgets equivalentes.

C está correta.

Fontes: "Input Reference Set Selector"; "Reference Set Selector"; "Association Tab Properties".

## Questão 79

Resposta correta: D

Dificuldade: Difícil

Tema: React Client - UI Version Differences

Confiança: Alta

Explicação: Reference Selector e Input Reference Set Selector Dojo estão documentados como incompatíveis com React client. A recomendação é migrar para widget compatível, como Combo Box.

D está correta.

Risco de versão: alto em materiais antigos. Muitas questões históricas assumem o client Dojo.

Fontes: "Reference Selector", fevereiro 2026; "Input Reference Set Selector", fevereiro 2026; "Preferences", documentação atual.

## Questão 80

Resposta correta: B

Dificuldade: Médio

Tema: UI Security

Confiança: Alta

Explicação: Conditional Visibility controla o que é exibido, não a autorização real sobre dados e lógica.

B está correta.

Fontes: "Frequently Asked Questions - Security"; "Module Security"; "Best Practices for App Security".

## Questão 81

Resposta correta: B

Dificuldade: Fácil

Tema: Layout

Confiança: Alta

Explicação: Layouts são recursos compartilhados. Alterações no layout podem ser herdadas pelas páginas que o utilizam.

B está correta.

Fontes: "Pages"; "Page Template"; "Snippet".

## Questão 82

Resposta correta: D

Dificuldade: Médio

Tema: Page Templates

Confiança: Alta

Explicação: Templates destinados a New/Edit têm requisitos estruturais específicos, incluindo exatamente um top-level Data View.

D está correta.

Fontes: "Page Template"; "Pages"; "Data Sources".

## Questão 83

Resposta correta: D

Dificuldade: Difícil

Tema: Import Mapping

Confiança: Alta

Explicação: Import Mapping define como XML ou JSON recebido é transformado em Mendix objects.

D está correta.

A, B e C são conceitos não relacionados.

Fontes: "Import with Mapping"; "Import Mappings"; "Mapping Documents".

## Questão 84

Resposta correta: B

Dificuldade: Médio

Tema: Export Mapping

Confiança: Alta

Explicação: Export Mapping faz a direção oposta: Mendix objects para representação XML/JSON.

B está correta.

Fontes: "Export With Mapping"; "Export Mappings"; "Mapping Documents".

## Questão 85

Resposta correta: B

Dificuldade: Médio

Tema: Published REST - Security

Confiança: Alta

Explicação: Published REST Services oferecem mecanismos de autenticação configuráveis, incluindo username/password, active session e custom authentication.

B está correta.

Ocultar um endpoint ou widget não é segurança.

Fontes: "Published REST Services"; "Published REST Service"; "Published OData/GraphQL Services".

## Questão 86

Resposta correta: C

Dificuldade: Médio

Tema: Consumed REST - Headers

Confiança: Alta

Explicação: Call REST Service permite configurar Custom HTTP Headers, inclusive Authorization.

C está correta.

Fontes: "Call REST Service"; "Consumed REST Service"; "Published REST Operation Parameters".

## Questão 87

Resposta correta: B

Dificuldade: Fácil

Tema: External Entities

Confiança: Alta

Explicação: External Entity representa no domain model dados disponibilizados por serviço externo, tipicamente OData registrado/consumido pela integração Mendix.

B está correta.

A está errada porque não é simplesmente uma cópia persistente integral.

Questão inspirada em dumps 2026 com alta frequência de external entities.

Fontes: "External Entities", julho 2026; "Consumed OData Services"; Docsity Intermediate Developer Exam 2026.

## Questão 88

Resposta correta: A

Dificuldade: Difícil

Tema: External Entities - Write

Confiança: Alta

Explicação: Commit Object não persiste external entities. Para objetos externos updatable/creatable, usa-se Send External Object.

A está correta.

B é a pegadinha principal.

Fontes: "Send External Object"; "External Entities"; "Write Data to Another App".

## Questão 89

Resposta correta: C

Dificuldade: Médio

Tema: External Entity Associations

Confiança: Alta

Explicação: Ao criar associação entre local persistable e external entity, a local persistable precisa ser owner.

C está correta.

Fontes: "Consumed OData Services"; "External Entities"; "Association Tab Properties".

## Questão 90

Resposta correta: B

Dificuldade: Médio

Tema: Import Mapping - Object Handling

Confiança: Alta

Explicação: Import mappings podem criar objetos, procurar objetos existentes no banco ou utilizar microflow customizado para obtê-los.

B está correta.

A é uma simplificação incorreta.

Fontes: "Import Mappings"; "Import with Mapping"; "Mapping Documents".

## Questão 91

Resposta correta: B

Dificuldade: Difícil

Tema: Published REST

Confiança: Alta

Explicação: Ao gerar POST/PATCH para resource baseado em entidade, Studio Pro cria artefatos que incluem import mappings para transformar requests recebidos.

B está correta.

Fontes: "Generating a Published REST Resource"; "Published REST Services"; "Import Mappings".

## Questão 92

Resposta correta: C

Dificuldade: Médio

Tema: External Entities

Confiança: Alta

Explicação: External Entities escrevíveis não usam Commit Object tradicional. Ações como Send External Object são utilizadas.

C está correta.

D é falsa porque algumas external entities são updatable/creatable.

Fontes: "External Entities"; "Send External Object"; "Consumed OData Services".

## Questão 93

Resposta correta: D

Dificuldade: Fácil

Tema: Languages

Confiança: Alta

Explicação: Default Language é usada quando não existe idioma aplicável ao usuário e como fallback para translatable text ausente em outro idioma.

D está correta.

Fontes: "Languages Tab", março 2026; "Language Settings", maio 2026; "Translating Your App Content", maio 2026.

## Questão 94

Resposta correta: A

Dificuldade: Médio

Tema: Languages - Operations

Confiança: Alta

Explicação: Copy transfere os textos para destination sem remover o conteúdo da source. Move, por contraste, remove os textos da source.

A está correta.

Fontes: "Language Operations", junho 2026; "Language Menu"; "Language Settings".

## Questão 95

Resposta correta: D

Dificuldade: Difícil

Tema: Performance - Indexes

Confiança: Alta

Explicação: A documentação informa que search fields com Comparison = Contains não aproveitam a melhoria do índice.

D está correta.

A, B e C representam cenários potencialmente compatíveis com uso de índices.

Fontes: "Indexes"; "XPath Constraint Functions"; "General Development Best Practices".

## Questão 96

Resposta correta: C

Dificuldade: Médio

Tema: Performance - Database Access

Confiança: Alta

Explicação: Fazer Retrieve from database dentro de loop para cada objeto é um padrão que pode gerar milhares de round trips/queries e degradar desempenho. O desenho deve ser revisto para recuperar dados em conjuntos sempre que possível.

A e B são falsas.

C está correta.

D não ocorre.

Fontes: "Retrieve Object(s)", Mendix Documentation; "General Development Best Practices"; "Indexes".

## Questão 97

Resposta correta: A

Dificuldade: Difícil

Tema: Git / Team Server

Confiança: Alta

Explicação: A documentação informa que Studio Pro executa pós-processamento ao baixar uma clone Git pela interface. Usar clone criada diretamente por ferramenta de terceiros como fluxo normal de Studio Pro não é suportado.

A está correta.

B, C e D são falsas.

Risco de versão: alguns materiais antigos foram escritos quando SVN era predominante.

Fontes: "Team Server", julho 2026; "Using Version Control in Studio Pro", julho 2026; "Version Control FAQ", julho 2026.

## Questão 98

Resposta correta: B

Dificuldade: Fácil

Tema: Version Control - Revert

Confiança: Alta

Explicação: Revert restaura mudanças locais não committed ao estado correspondente à última versão committed.

B está correta.

A é external data.

C é mapping.

D é banco de desenvolvimento.

Fontes: "Using Version Control in Studio Pro"; versão Mendix 9 da mesma documentação; "Version Control".

## Questão 99

Resposta correta: B

Dificuldade: Médio

Tema: Version Control - App Creation

Confiança: Alta

Explicação: Em apps criados com online services habilitados, Studio Pro cria o repositório remoto/Team Server e uma working copy.

B está correta.

A, C e D são falsas.

Fontes: "Enabling Version Control for Your App", julho 2026; "Using Version Control in Studio Pro"; "Team Server".

## Questão 100

Resposta correta: B

Dificuldade: Difícil

Tema: Development Database - Data Snapshot

Confiança: Alta

Explicação: O banco local de desenvolvimento não é compartilhado simplesmente por commits comuns do modelo. Mendix oferece Add Snapshot of Data para versionar e compartilhar uma snapshot do banco de desenvolvimento pelo Team Server.

A é transformação de dados.

B está correta.

C é UI.

D é autenticação.

Questão claramente inspirada em padrão recorrente dos study guides, mas confirmada pela documentação atual.

Divergência encontrada: alguns materiais antigos descrevem o procedimento apenas como "colocar o snapshot no deployment directory". A documentação atual descreve primeiro a criação e commit do data snapshot no Team Server; para utilizar um snapshot recebido, o `data-snapshot.zip` é extraído e seus dados são aplicados ao diretório de deployment local.

Fontes: "Share the Development Database", Mendix Documentation, 2025; "Import and Export Apps, Modules, Widgets, and Documents", Mendix Documentation; Docsity Study Guide 2026.

# Análise geral do simulado

Principais assuntos cobrados:

- Domain model, associations, persistability, generalization e indexes.
- Microflows, transactions, commits, rollback, error handling, expressions e Rules.
- XPath, Entity Access, User Roles, Module Roles e segurança server-side.
- Pages, layouts, snippets, page templates e data sources.
- Version control, Team Server, branches, conflicts, revert e data snapshots.
- REST, mappings e external entities.
- Nanoflows e execução offline.
- Agile/Scrum.
- Languages e traduções.
- Performance.

Distribuição aproximada por assunto:

- Microflows, nanoflows, application logic e transactions: 25 questões.
- Domain model e data modeling: 20 questões.
- XPath e security: 15 questões.
- Pages e UI: 12 questões.
- Integrations, mappings e external data: 10 questões.
- Version control e colaboração: 10 questões.
- Agile/Scrum: 4 questões.
- Languages e outros temas: 4 questões.

Distribuição de dificuldade:

- Fácil: 20 questões.
- Médio: 55 questões.
- Difícil: 25 questões.

Os assuntos mais influenciados por padrões encontrados em dumps e simulados foram XPath, associations, sub-microflows, annotations, Rules, excluded documents, version control conflicts, data snapshots, anonymous users, page building, external entities e Send External Object. Materiais Docsity publicados em 2025 e 2026 repetem esses assuntos de forma significativa.

Os cinco learning paths citados publicamente em 2025-2026 como conteúdo de preparação para o Intermediate são "Unlocking True Collaboration", "Constrain Your Data Using XPath", "Create an App with Advanced Page Building", "Building an Event App Using Microflows" e "Expand Your Domain Modeling Skills". Isso explica o peso maior dado a colaboração, XPath, páginas, microflows e domain modeling. A página oficial atual da Mendix descreve o Intermediate Developer como alguém capaz de construir funcionalidades sofisticadas com orientação limitada e recomenda cerca de 30-40 horas de preparação e experiência prática.

Os temas com maior risco de respostas desatualizadas são UI baseada em Dojo versus React client, Reference Selector e Reference Set Selector antigos, Team Server SVN versus Git, nomenclatura Data Hub/Catalog, external entities e recursos cuja interface mudou entre Mendix 9, 10 e 11. Por exemplo, Reference Selector e Input Reference Set Selector Dojo estão documentados em 2026 como incompatíveis com React client e possuem orientação de migração para widgets compatíveis, enquanto muitos study guides antigos continuam tratando esses widgets como opções universais.

Outra divergência relevante envolve segurança. Materiais de preparação frequentemente simplificam Page Access ou visibility como mecanismos suficientes para restringir funcionalidade. A documentação oficial é explícita em afirmar que visibility não equivale a security: Entity Access e Microflow Access continuam sendo essenciais para impedir acesso não autorizado no Runtime.

External entities também exigem cuidado. Dumps recentes enfatizam "Data Hub", external entities e Send External Object. A ideia central continua válida, mas a documentação atual descreve external entities como representações de dados de serviços externos disponíveis através dos mecanismos de integração/Catalog, e deixa explícito que Commit Object não persiste suas alterações.

Checklist de verificação:

- Conteúdo oficial do Intermediate confrontado com página atual da Mendix Academy e informações públicas recentes sobre os learning paths.
- Domain Model validado contra documentação atual de entities, persistability, associations, validation rules e indexes.
- Microflows e nanoflows verificados contra documentação atual de execution location, retrieves, commits, rollback e error handling.
- Segurança validada contra Access Rules, App Security, Module Security e Security FAQ.
- REST e mappings verificados contra documentação de Call REST Service, Published REST, Import Mapping e Export Mapping.
- External entities verificadas contra documentação atual de External Entities, Consumed OData Services e Send External Object.
- Version control validado contra documentação Team Server e Studio Pro de julho de 2026.
- Scrum confrontado com a versão oficial atual do Scrum Guide, de novembro de 2020.
- Padrões de dumps comparados com vários materiais Docsity publicados ou atualizados em 2025-2026, sem aceitar suas alegações de "verified" como prova de correção.
- Cada questão foi formulada para possuir exatamente uma resposta correta.

Data de verificação das fontes online: 11 de setembro de 2026.