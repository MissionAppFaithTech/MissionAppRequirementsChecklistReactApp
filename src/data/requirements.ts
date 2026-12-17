export type RequirementKind = 'functional' | 'non-functional';

export type RequirementNode = {
  id: string;
  code: string;
  title: string;
  description?: string;
  children?: RequirementNode[];
};

const item = (id: string, code: string, title: string, description?: string, children?: RequirementNode[]): RequirementNode => ({
  id, code, title, description, children,
});

export const functionalRequirements: RequirementNode[] = [
  item('rf-1', 'RF 1', 'Autenticação e Acesso', 'Entrada segura para apoiadores, missionários e administradores.', [
    item('rf-1-1', 'RF 1.1', 'Login', 'Fluxo padrão de e-mail e senha para apoiadores e missionários (inclusive com cargo de avaliador) e administradores.'),
    item('rf-1-2', 'RF 1.2', 'Redefinição de senha', 'Fluxo seguro de recuperação por e-mail.'),
    item('rf-1-3', 'RF 1.3', 'Aprovação de cadastro', 'Administrador ou usuário com cargo de avaliador aprova manualmente as solicitações em área exclusiva do Painel Administrativo.'),
    item('rf-1-4', 'RF 1.4', 'Acesso sem autenticação em rotas públicas', 'Visitantes acessam perfis, doações, projetos, pesquisas, Home, campanhas e conteúdos apenas em modo de leitura.', [
      item('rf-1-4-1', 'RF 1.4.1', 'Fluxo de visitantes e alertas', 'Exibe convite para cadastro e alerta ao tentar uma ação protegida.'),
      item('rf-1-4-new-routes', 'RF 1.4.a', 'Novas rotas públicas', 'Página Inicial, Página de Campanhas e páginas de campanha (inclusive Igreja Perseguida), Área de Conteúdos, Área da Igreja Perseguida e páginas de Personas; interações continuam exigindo login.'),
    ]),
    item('rf-1-5', 'RF 1.5', 'Acesso com autenticação', 'Usuários autenticados acessam as rotas com seus privilégios completos.'),
  ]),
  item('rf-2', 'RF 2', 'Cadastro de Apoiador', 'Auto-cadastro, vínculo opcional com comunidade de fé e gerenciamento de perfil.', [
    item('rf-2-1', 'RF 2.1', 'Cadastro de apoiador', 'Solicita dados pessoais, contato e comunidade de fé opcional.', [
      item('rf-2-1-faith', 'RF 2.1.a', 'Busca de comunidade de fé', 'Seletor com busca e sugestões em tempo real.'),
      item('rf-2-1-new-faith', 'RF 2.1.b', 'Adicionar nova comunidade de fé', 'Modal com nome, localização, pastor e contatos; campos obrigatórios validam antes de salvar.'),
      item('rf-2-1-persist', 'RF 2.1.c', 'Persistência e seleção automática', 'Nova comunidade fica disponível para outros usuários e é selecionada no cadastro em andamento.'),
    ]),
    item('rf-2-3', 'RF 2.3', 'Gerenciamento de perfil do apoiador', 'Visualiza e edita nome, minibiografia e comunidade.', [
      item('rf-2-3-photo', 'RF 2.3.a', 'Foto de perfil otimizada', 'Upload com compressão automática.'),
      item('rf-2-3-username', 'RF 2.3.b', 'Nome de usuário único', 'Valida unicidade em toda a plataforma.'),
    ]),
  ]),
  item('rf-3', 'RF 3', 'Cadastro de Missionário', 'Cadastro completo, verificação de e-mail e aprovação administrativa.', [
    item('rf-3-1', 'RF 3.1', 'Cadastrar missionário', 'Reúne dados pessoais, eclesiásticos e da atuação missionária.', [
      item('rf-3-1-data', 'RF 3.1.1', 'Informações necessárias', 'E-mail, telefones, identidade, bio, comunidade, pastor e agência missionária.'),
      item('rf-3-1-agency', 'RF 3.1.2', 'Agências missionárias', 'Busca, seleção e criação de agência em fluxo equivalente ao da comunidade de fé.', [
        item('rf-3-1-agency-modal', 'RF 3.1.2.a', 'Modal de cadastro da agência', 'Nome, país, estado, cidade e telefone obrigatório, além de dados opcionais.'),
        item('rf-3-1-agency-unverified', 'RF 3.1.2.b', 'Agência nasce não verificada', 'Agência criada no cadastro fica "Não verificada" até o Administrador ou Avaliador verificá-la (RF 25).'),
      ]),
      item('rf-3-1-profile', 'RF 3.1.3', 'Gerenciamento de perfil do missionário', 'Edição de dados, foto otimizada e validação de nome de usuário.'),
    ]),
    item('rf-3-2', 'RF 3.2', 'E-mail de verificação do missionário', 'Verificação em até sete dias; cadastros não confirmados são removidos.'),
    item('rf-3-3', 'RF 3.3', 'E-mail de alerta para o administrador', 'Notifica o administrador após a confirmação do e-mail.'),
    item('rf-3-4', 'RF 3.4', 'Aprovação do administrador', 'Aprovação realizada pelo painel de gerenciamento de missionários.'),
    item('rf-3-5', 'RF 3.5', 'Primeiro login do missionário', 'Completa informações importantes da bio no primeiro acesso.'),
  ]),
  item('rf-4', 'RF 4', 'Papéis e Privilégios do Missionário', 'Permissões para identidade, projetos, doações, conexões e descoberta.', [
    item('rf-4-1', 'RF 4.1', 'Identidade e perfil', 'Página dedicada para gerenciar a apresentação.', [
      item('rf-4-1-1', 'RF 4.1.1', 'Edição de cabeçalho', 'Personaliza avatar, nome e minibiografia.'),
      item('rf-4-1-2', 'RF 4.1.2', 'Edição de conta', 'Atualiza e-mail, senha, comunidade de fé e pastor.'),
    ]),
    item('rf-4-2', 'RF 4.2', 'Projetos e conteúdo', 'Gerencia a vitrine de sua causa e comunica atualizações.', [
      item('rf-4-2-1', 'RF 4.2.1', 'Projetos de impacto', 'Cria, edita e exclui seus projetos.'),
      item('rf-4-2-2', 'RF 4.2.2', 'Criação de postagens', 'Publica imagem e legenda para seguidores.'),
    ]),
    item('rf-4-3', 'RF 4.3', 'Configuração financeira', 'Define como deseja receber recursos.', [
      item('rf-4-3-1', 'RF 4.3.1', 'Área de doações', 'Acessa a configuração de recebimentos.'),
      item('rf-4-3-2', 'RF 4.3.2', 'Métodos de recebimento', 'Cadastra chaves Pix e dados de transferência.'),
    ]),
    item('rf-4-4', 'RF 4.4', 'Interação social e conteúdo', 'Segue ministérios e acompanha timelines.', [
      item('rf-4-4-1', 'RF 4.4.1', 'Rede de conexões', 'Segue outros missionários.'),
      item('rf-4-4-2-feeds', 'RF 4.4.2', 'Feeds pessoal e de conexões', 'Feed pessoal na aba Postagens do perfil; feed de quem segue no final da Página Inicial, sua tela após o login.'),
    ]),
    item('rf-4-5', 'RF 4.5', 'Busca e descoberta', 'Localiza pessoas e projetos na plataforma.', [
      item('rf-4-5-1', 'RF 4.5.1', 'Pesquisa global', 'Pesquisa apoiadores, missionários e projetos.'),
      item('rf-4-5-2', 'RF 4.5.2', 'Exploração', 'Acessa a aba de Projetos de Impacto.'),
    ]),
  ]),
  item('rf-5', 'RF 5', 'Papéis e Privilégios do Apoiador', 'Perfil, feed, descoberta e relacionamento com missionários.', [
    item('rf-5-1', 'RF 5.1', 'Perfil e conta do apoiador', 'Gerencia dados pessoais e credenciais.', [
      item('rf-5-1-1', 'RF 5.1.1', 'Edição de cabeçalho', 'Personaliza foto e informações públicas.'),
      item('rf-5-1-2', 'RF 5.1.2', 'Área de conta pessoal', 'Gerencia e-mail, senha e dados eclesiásticos.'),
    ]),
    item('rf-5-2', 'RF 5.2', 'Interação social do apoiador', 'Relacionamento focado em seguir missionários.', [
      item('rf-5-2-1', 'RF 5.2.1', 'Regra de conexão', 'Pode seguir perfis de missionários.'),
      item('rf-5-2-2', 'RF 5.2.2', 'Restrição', 'Não pode seguir outros apoiadores.'),
    ]),
    item('rf-5-3', 'RF 5.3', 'Feed do apoiador', 'Agrega cronologicamente publicações dos missionários seguidos.', [
      item('rf-5-3-1-home', 'RF 5.3.1', 'Feed na Página Inicial', 'Postagens dos missionários seguidos no final da Página Inicial, tela exibida após o login; não é mais aba do perfil.'),
    ]),
    item('rf-5-4', 'RF 5.4', 'Descoberta e recomendação', 'Apresenta novas causas e buscas.', [
      item('rf-5-4-1-projects', 'RF 5.4.1', 'Aba Projetos de Impacto', 'Recomenda projetos, priorizando os associados a campanhas curadas; campanhas não aparecem na aba.'),
      item('rf-5-4-2', 'RF 5.4.2', 'Pesquisa', 'Busca missionários e projetos específicos.'),
      item('rf-5-4-3', 'RF 5.4.3', 'Campanhas e conteúdos', 'Vê e compartilha campanhas e conteúdos, curte conteúdos e marca "Estou orando"; apoio financeiro fora da plataforma.'),
    ]),
    item('rf-5-5', 'RF 5.5', 'Interação e doação', 'Visita perfis e realiza contribuições externas.', [
      item('rf-5-5-1', 'RF 5.5.1', 'Visualização de perfis', 'Vê bio, contato, projetos, campanhas e postagens.'),
      item('rf-5-5-2', 'RF 5.5.2', 'Realização de doações', 'Acessa Pix ou transferência pelo perfil.'),
    ]),
  ]),
  item('rf-6', 'RF 6', 'Barra de Navegação', 'NavBar adaptável, disponível em todas as páginas.', [
    item('rf-6-1', 'RF 6.1', 'Estrutura geral', 'Acesso rápido às funcionalidades essenciais.'),
    item('rf-6-2', 'RF 6.2', 'Itens para usuário autenticado', 'Home, pesquisar, projetos, conta, sair, conteúdos e Igreja Perseguida.', [
      item('rf-6-2-1-login-home', 'RF 6.2.1', 'Home', 'Abre a Página Inicial Administrável, também exibida logo após o login, com o feed fixo no final (RF 24.3).'),
      item('rf-6-2-2', 'RF 6.2.2', 'Pesquisar', 'Acessa busca de missionários e projetos.'),
      item('rf-6-2-3', 'RF 6.2.3', 'Projetos', 'Abre a exploração de novos projetos.'),
      item('rf-6-2-4', 'RF 6.2.4', 'Conta', 'Abre configurações de conta.'),
      item('rf-6-2-5', 'RF 6.2.5', 'Sair', 'Encerra a sessão.'),
      item('rf-6-2-6', 'RF 6.2.6', 'Conteúdos', 'Abre a Área de Conteúdos (RF 22); também visível para visitantes.'),
      item('rf-6-2-7', 'RF 6.2.7', 'Igreja Perseguida', 'Abre a Área da Igreja Perseguida (RF 23); também visível para visitantes.'),
    ]),
    item('rf-6-3', 'RF 6.3', 'Comportamento do visitante', 'Exibe logo e ações de cadastro ou login; a landing page tem o botão "Conhecer a plataforma".'),
  ]),
  item('rf-7', 'RF 7', 'Busca e Filtragem', 'Pesquisa global com resultados acionáveis.', [
    item('rf-7-1', 'RF 7.1', 'Acesso à busca', 'Ícone ou campo explícito no cabeçalho.'),
    item('rf-7-2', 'RF 7.2', 'Critérios de filtragem', 'Nome de usuário, título de projeto e campanha.'),
    item('rf-7-2-search-content', 'RF 7.2.a', 'Busca de conteúdos e personas', 'Encontra títulos de Conteúdos e nomes narrativos de Personas (levando à página da Persona); itens retirados do ar não aparecem.'),
    item('rf-7-3', 'RF 7.3', 'Exibição de resultados', 'Lista ou grade com foto, nome e destino clicável.'),
  ]),
  item('rf-8', 'RF 8', 'Postagens', 'Publicações, likes e preparação para comentários.', [
    item('rf-8-1', 'RF 8.1', 'Criação de postagens', 'Apenas missionários criam legenda, até três imagens e links opcionais.', [
      item('rf-8-1-caption', 'RF 8.1.a', 'Legenda obrigatória', 'Toda postagem precisa de legenda.'),
      item('rf-8-1-images', 'RF 8.1.b', 'Limite global de imagens', 'Cada imagem incrementa contador limitado a 50.'),
    ]),
    item('rf-8-2', 'RF 8.2', 'Gerenciamento de postagens', 'Missionário exclui posts e arquivos associados; limite de imagens pede confirmação para substituir a mais antiga.'),
    item('rf-8-3', 'RF 8.3', 'Comentários', 'Não haverá comentários inicialmente, mas a arquitetura deve estar preparada.'),
    item('rf-8-4', 'RF 8.4', 'Likes', 'Qualquer usuário pode gostar e remover seu like.'),
    item('rf-8-5', 'RF 8.5', 'Segurança nas postagens', 'Menu de opções abre o fluxo de denúncia do RF 16.'),
  ]),
  item('rf-9', 'RF 9', 'Projetos de Impacto', 'Vitrine principal da causa de cada missionário.', [
    item('rf-9-1', 'RF 9.1', 'Cadastro de projeto', 'Somente missionário adiciona projeto ao próprio perfil.'),
    item('rf-9-2', 'RF 9.2', 'Estrutura do projeto', 'Título, vídeo opcional, descrição, capa obrigatória e dados de campanha.', [
      item('rf-9-2-cover', 'RF 9.2.a', 'Imagem de capa', 'Upload obrigatório de imagem representativa.'),
      item('rf-9-2-campaign', 'RF 9.2.b', 'Selo e título de campanha', 'Exibidos quando houver associação.'),
    ]),
    item('rf-9-3', 'RF 9.3', 'Visualização e denúncia', 'Imagem com zoom, vídeo, descrição e menu para denunciar.'),
    item('rf-9-4', 'RF 9.4', 'Edição e exclusão', 'Altera qualquer dado ou exclui com confirmação explícita.'),
  ]),
  item('rf-10', 'RF 10', 'Perfil do Missionário', 'Identidade pública, abas de conteúdo e gestão de seguidores.', [
    item('rf-10-1', 'RF 10.1', 'Identidade no cabeçalho', 'Avatar, nome, role, usuário, agência, selo e minibiografia.'),
    item('rf-10-2', 'RF 10.2', 'Dono versus visitante', 'Ações mudam conforme quem visualiza o perfil.'),
    item('rf-10-3', 'RF 10.3', 'Botões de ação', 'Link, contato, doações, seguir, editar, menu e denunciar.'),
    item('rf-10-4', 'RF 10.4', 'Navegação interna por abas', 'Sobre, Projeto, Campanha e Postagens, com aba ativa destacada.'),
    item('rf-10-5', 'RF 10.5', 'Edição do cabeçalho e perfil', 'Formulário com foto, nome, usuário, bio e contato; cancelar ou submeter.'),
    item('rf-10-6', 'RF 10.6', 'Seguidores', 'Contador, cards clicáveis e paginação ou carregar mais.'),
    item('rf-10-7', 'RF 10.7', 'Aba Sobre', 'Bio, história, locais, agência, comunidade, pedidos e versículo; campos editáveis.'),
  ]),
  item('rf-11', 'RF 11', 'Perfil do Apoiador', 'Perfil público com exploração e edição; o feed fica na Página Inicial.', [
    item('rf-11-1', 'RF 11.1', 'Identidade no cabeçalho', 'Avatar, nome, role, usuário, minibiografia e comunidade.'),
    item('rf-11-2', 'RF 11.2', 'Dono versus visitante', 'Dono vê seguindo e editar; visitante vê apenas o menu de denúncia.'),
    item('rf-11-3', 'RF 11.3', 'Botões de ação', 'Editar, seguindo e denúncia.'),
    item('rf-11-4-explore', 'RF 11.4', 'Navegação por abas', 'Somente a aba Explorar, com aba ativa destacada; o feed fica na Página Inicial.'),
    item('rf-11-5', 'RF 11.5', 'Edição do perfil', 'Foto, nome, usuário e minibiografia; cancelar ou submeter.'),
    item('rf-11-6', 'RF 11.6', 'Seguindo', 'Lista paginada de missionários acompanhados.'),
  ]),
  item('rf-12', 'RF 12', 'Área de Doações', 'Configuração de Pix e transferência, sempre processados fora do aplicativo.', [
    item('rf-12-1', 'RF 12.1', 'Visão do missionário', 'Configura recebimentos e mensagem aos apoiadores.', [
      item('rf-12-1-1', 'RF 12.1.1', 'Mensagem aos apoiadores', 'Edita apelo ou agradecimento exibido no topo.'),
      item('rf-12-1-2', 'RF 12.1.2', 'Métodos disponíveis', 'Pix simples (somente a chave, sem QR Code) ou transferência bancária, com campos e cópia de dados.'),
      item('rf-12-1-4', 'RF 12.1.4', 'Status da configuração', 'Indica método Ativo ou Pendente.'),
    ]),
    item('rf-12-2', 'RF 12.2', 'Visão do apoiador', 'Exibe mensagem e método configurado; pagamento ocorre fora do app.'),
    item('rf-12-3', 'RF 12.3', 'Segurança e processamento', 'Não armazena cartões nem participa do processamento financeiro.'),
  ]),
  item('rf-13', 'RF 13', 'Campanhas de Divulgação', 'Campanhas Default e da Igreja Perseguida, com página própria e Página de Campanhas.', [
    item('rf-13-1', 'RF 13.1', 'Cadastro de campanhas', 'Título, subtítulo, descrição, banners, selo, imagens, links e datas.'),
    item('rf-13-1-type-agency', 'RF 13.1.a', 'Tipo, agência e foco em conscientização', 'Tipo Default ou Igreja Perseguida; agência parceira verificada opcional (Default) ou obrigatória (Igreja Perseguida); sem metas nem valores arrecadados.'),
    item('rf-13-2', 'RF 13.2', 'Associação de projetos', 'Uma campanha pode ter vários projetos; um projeto pode estar em várias campanhas.'),
    item('rf-13-3-page', 'RF 13.3', 'Página da campanha', 'Página própria acessada pela Home e pela Página de Campanhas, com agência vinculada, cards dos projetos associados (Default) ou personas (Igreja Perseguida); sem botão "Ir para a seção de Projetos".'),
    item('rf-13-4', 'RF 13.4', 'Relação com a exploração de projetos', 'Campanhas ficam fora da Seção de Projetos de Impacto; projetos em campanha são sinalizados e priorizados.', [
      item('rf-13-4-1-outside', 'RF 13.4.1', 'Campanhas fora da Seção de Projetos', 'Nenhuma campanha é exibida na Aba de Exploração; só na Home, na Página de Campanhas, na própria página e (Igreja Perseguida) na Área da Igreja Perseguida.'),
      item('rf-13-4-2', 'RF 13.4.2', 'Projetos vinculados', 'Cards exibem selo e título da campanha e aparecem com prioridade (RF 14.4).'),
      item('rf-13-4-3', 'RF 13.4.3', 'Descoberta de campanhas', 'Campanhas aparecem nas buscas.'),
    ]),
    item('rf-13-5', 'RF 13.5', 'Compartilhamento', 'Cada campanha tem URL própria.'),
    item('rf-13-6', 'RF 13.6', 'Exibição pública', 'Somente campanhas Publicadas aparecem; rascunhos e arquivadas ficam ocultas.'),
    item('rf-13-7', 'RF 13.7', 'Padrão de criação', 'Factory Method e Template Method sustentam tipos futuros sem duplicação.'),
    item('rf-13-7-persecuted', 'RF 13.7.a', 'Subclasse Campanha da Igreja Perseguida', 'CampanhaIgrejaPerseguida exige agência verificada (até no rascunho), não aceita projetos e é o único tipo com CampaignPersona.'),
    item('rf-13-8', 'RF 13.8', 'Página de Campanhas', 'Lista todas as campanhas publicadas, acessada pela seção "Campanhas" da Home.', [
      item('rf-13-8-1', 'RF 13.8.1', 'Campanha em destaque', 'Administrador ou Avaliador marca uma; sem marcação, destaca a vigente com início mais recente.'),
      item('rf-13-8-2', 'RF 13.8.2', 'Listagem e filtros', 'Cards paginados com filtro Todas, Default ou Igreja Perseguida.'),
    ]),
  ]),
  item('rf-14', 'RF 14', 'Seção de Projetos de Impacto', 'Exploração de iniciativas que o usuário ainda não segue.', [
    item('rf-14-1', 'RF 14.1', 'Aba de projetos', 'Aba dedicada para missionários e apoiadores.'),
    item('rf-14-2', 'RF 14.2', 'Visualização em cards', 'Foto, nome, título, descrição, capa e campanha.', [
      item('rf-14-2-1', 'RF 14.2.1', 'Título do projeto', 'Texto curto descritivo.'),
      item('rf-14-2-2', 'RF 14.2.2', 'Missionário responsável', 'Foto e nome do missionário.'),
      item('rf-14-2-3', 'RF 14.2.3', 'Descrição', 'Breve descrição ou slogan.'),
      item('rf-14-2-4', 'RF 14.2.4', 'Imagem de capa', 'Capa ilustrativa.'),
      item('rf-14-2-5', 'RF 14.2.5', 'Selo de campanha', 'Selo exibido quando associado.'),
      item('rf-14-2-6', 'RF 14.2.6', 'Título da campanha', 'Campanha relacionada exibida no card.'),
    ]),
    item('rf-14-3', 'RF 14.3', 'Interação com cards', 'Card leva ao perfil do missionário para seguir ou doar.'),
    item('rf-14-4-curation', 'RF 14.4', 'Conteúdo sugerido e algoritmo', 'Projetos de campanhas Default publicadas vêm primeiro (sem contêiner da campanha); depois, recomendações paginadas aleatórias.'),
  ]),
  item('rf-15', 'RF 15', 'Configurações de Conta', 'Área privada para credenciais e dados eclesiásticos.', [
    item('rf-15-1', 'RF 15.1', 'Acesso às configurações', 'Restrito ao próprio usuário autenticado.'),
    item('rf-15-2', 'RF 15.2', 'Credenciais de acesso', 'Altera e-mail com senha atual e redefine senha com confirmação.', [
      item('rf-15-2-1', 'RF 15.2.1', 'Alteração de e-mail de login', 'Altera o e-mail de login confirmando a senha atual.'),
      item('rf-15-2-2', 'RF 15.2.2', 'Redefinição de senha', 'Troca a senha com a senha atual e confirmação, ou dispara o link seguro de redefinição por e-mail.'),
    ]),
    item('rf-15-3', 'RF 15.3', 'Dados eclesiásticos', 'Atualiza comunidade, endereço, site, telefones e pastor livremente, a qualquer momento, sem prazo limite nem pedido formal à administração.'),
    item('rf-15-4', 'RF 15.4', 'Validações e segurança', 'Confere e-mail em uso e notifica alterações sensíveis.'),
    item('rf-15-5', 'RF 15.5', 'Exclusão e soft delete', 'Apoiadores podem ter hard delete; missionários e denúncias usam exclusão lógica.'),
  ]),
  item('rf-16', 'RF 16', 'Sistema de Denúncias', 'Denúncias únicas de perfis, projetos e postagens, com moderação.', [
    item('rf-16-1', 'RF 16.1', 'Denúncia de perfis', 'Menu do perfil abre o fluxo de denúncia.'),
    item('rf-16-2', 'RF 16.2', 'Denúncia de projetos', 'Menu do projeto permite denunciar uma vez.'),
    item('rf-16-3', 'RF 16.3', 'Denúncia de postagens', 'Menu da postagem permite denunciar uma vez.'),
    item('rf-16-4', 'RF 16.4', 'Modal de denúncia', 'Motivo obrigatório, opção Outro, confirmação e toast de sucesso ou falha.'),
    item('rf-16-5', 'RF 16.5', 'Suspensão por acúmulo', 'Dez denúncias de usuários diferentes aplicam soft delete e role suspensa.'),
    item('rf-16-6', 'RF 16.6', 'Alertas de suspensão', 'E-mail para administração e usuário; painel é atualizado.'),
  ]),
  item('rf-17', 'RF 17', 'Administração do Sistema', 'Provisionamento de administradores e acesso controlado ao painel de gestão.', [
    item('rf-17-1', 'RF 17.1', 'Cadastro de administrador', 'Sem auto-cadastro público: contas com role "Administrador" vêm de provisionamento interno. Avaliador não é conta nova, e sim cargo atribuído a usuário existente (RF 18.6 e RF 20).'),
    item('rf-17-2', 'RF 17.2', 'Autenticação administrativa e acesso ao painel', 'Administrador entra por credenciais administrativas; avaliador entra pelo login padrão (RF 1.1) e acessa o painel por atalho na interface.'),
    item('rf-17-3', 'RF 17.3', 'Privilégios', 'Avaliador exerce funções de administrador em todas as abas operacionais, sem permissões por área (inclusive Igreja Perseguida); atribuir/revogar o cargo e gerir contas de Administrador são prerrogativas exclusivas do Administrador (RF 18.6 e RF 20.6).'),
  ]),
  item('rf-18', 'RF 18', 'Painel Administrativo', 'Layout obrigatório do mockup com Visão Geral, usuários, conteúdos, mobilizações, Igreja Perseguida, moderação, configurações e histórico.', [
    item('rf-18-1-pending', 'RF 18.1', 'Solicitações pendentes', 'Lista paginada de missionários pendentes em Usuários > Missionários; a aba padrão do painel é a Visão Geral.'),
    item('rf-18-2', 'RF 18.2', 'Interface de aprovação', 'Exibe dados básicos e ação Aprovar.'),
    item('rf-18-3', 'RF 18.3', 'Processamento da aprovação', 'Atualiza status e envia boas-vindas.', [
      item('rf-18-3-1', 'RF 18.3.1', 'Atualização de status', 'Torna o missionário ativo e apto a entrar.'),
      item('rf-18-3-2', 'RF 18.3.2', 'Notificação automática', 'Envia e-mail de aceitação.'),
    ]),
    item('rf-18-4', 'RF 18.4', 'Gerenciamento de campanhas', 'Cria página, lista curada de projetos e campanhas da Igreja Perseguida com personas.', [
      item('rf-18-4-1', 'RF 18.4.1', 'Listagem de campanhas', 'Título, status, projetos e datas.'),
      item('rf-18-4-2', 'RF 18.4.2', 'Operações administrativas', 'Criar, editar, publicar, arquivar, excluir e duplicar.'),
      item('rf-18-4-3', 'RF 18.4.3', 'Associação de projetos', 'Pesquisa, associa e remove sem duplicar o mesmo projeto.'),
      item('rf-18-4-4', 'RF 18.4.4', 'Controle de publicação', 'Alterna Rascunho, Publicada e Arquivada.'),
      item('rf-18-4-5', 'RF 18.4.5', 'Ordenação de destaques', 'Remove item individual ou esvazia lista com confirmação.'),
      item('rf-18-4-persecuted', 'RF 18.4.a', 'Igreja Perseguida e destaque no painel', 'Tipo, agência e personas na listagem; escolher tipo na criação; vincular só agências verificadas; marcar destaque; gerir personas; retirar do ar e expurgar; duplicar sem personas.'),
    ]),
    item('rf-18-5', 'RF 18.5', 'Denunciados e reativação', 'Lista contas suspensas, mostra dez denúncias e permite reativar.', [
      item('rf-18-5-1', 'RF 18.5.1', 'Aba de denunciados', 'Exibe identidade, contato e motivos das denúncias.'),
      item('rf-18-5-2', 'RF 18.5.2', 'Mecanismos de reativação', 'Restaura visibilidade e remove restrições.'),
    ]),
    item('rf-18-6', 'RF 18.6', 'Gerenciamento de Avaliadores', 'Aba dedicada à atribuição e gestão do cargo de avaliador para apoiadores e missionários já cadastrados, acessível somente por Administradores.', [
      item('rf-18-6-1', 'RF 18.6.1', 'Aba de avaliadores', 'Listagem paginada com nome, nome de usuário, e-mail, tipo de conta base, data de atribuição e status do cargo.'),
      item('rf-18-6-2', 'RF 18.6.2', 'Atribuição e revogação do cargo', 'Pesquisa usuário por e-mail, nome ou nome de usuário e concede ou revoga a role; a revogação devolve a conta ao perfil original e preserva o histórico de ações.'),
    ]),
    item('rf-18-7', 'RF 18.7', 'Gerenciamento de organizações', 'Pesquisa e edita agências e comunidades, verifica agências e altera a agência de missionários.'),
    item('rf-18-8', 'RF 18.8', 'Gerenciamento de conteúdos', 'Busca, cria pelo formulário (RF 22.8), pré-visualiza, agenda, publica, arquiva, exclui e classifica conteúdos como Igreja Perseguida.'),
    item('rf-18-9', 'RF 18.9', 'Gerenciamento da página inicial', 'Edita seções por tipo de conteúdo (automático ou manual), escolhe os destaques, pré-visualiza, publica e restaura a Home, sem deploy.'),
    item('rf-18-10', 'RF 18.10', 'Visão geral e indicadores', 'Tela inicial do painel no layout da Figura 18.', [
      item('rf-18-10-1', 'RF 18.10.1', 'Banner de boas-vindas', 'Saudação com o nome do usuário e botão "Ver estatísticas detalhadas".'),
      item('rf-18-10-2', 'RF 18.10.2', 'Cartões de indicadores', 'Usuários ativos, Conteúdos publicados e Missionários cadastrados, com variação e sparkline de 30 dias.'),
      item('rf-18-10-3', 'RF 18.10.3', 'Estatísticas detalhadas', 'Gráficos ampliados dos três indicadores, dia a dia, nos últimos 30 dias.'),
      item('rf-18-10-4-featured', 'RF 18.10.4', 'Em destaque', 'Lista os itens dos Destaques da Home (conteúdos e a Campanha em Destaque) com o tipo de cada um, e "Ver todos" para Conteúdos.'),
      item('rf-18-10-5', 'RF 18.10.5', 'Atividades recentes', 'Últimas ações do histórico, com "Ver todas" para o Histórico de Alterações.'),
      item('rf-18-10-6', 'RF 18.10.6', 'Atalhos para os módulos', 'Bloco "Gerencie os principais módulos": Conteúdos, Usuários, Mobilizações e Igreja Perseguida.'),
    ]),
    item('rf-18-11', 'RF 18.11', 'Histórico de alterações', 'Registro somente leitura das ações administrativas, paginado e com filtros.'),
    item('rf-18-12', 'RF 18.12', 'Layout e menu lateral', 'Layout obrigatório da Figura 18: Visão geral, Conteúdos, Usuários, Mobilizações, Igreja Perseguida, Moderação e Configurações; sem Reconhecimento, sino e Dica do dia.'),
    item('rf-18-13', 'RF 18.13', 'Usuários: missionários e apoiadores', 'Missionários com a aprovação de pendentes; apoiadores somente para consulta.'),
    item('rf-18-14', 'RF 18.14', 'Módulo Igreja Perseguida', 'Reúne conteúdos, campanhas e personas da Igreja Perseguida, com retirada e expurgo.'),
  ]),
  item('rf-19', 'RF 19', 'Histórico de Campanhas', 'Registro leve, auditável e consultável do ciclo das campanhas.', [
    item('rf-19-1', 'RF 19.1', 'Registro histórico', 'Campanha, datas, projetos associados e missionários relacionados.'),
    item('rf-19-1-persecuted', 'RF 19.1.a', 'Histórico da Igreja Perseguida', 'Guarda tipo, agência e só o nome narrativo das personas, nunca identidade real; após expurgo, só nome e datas.'),
    item('rf-19-2', 'RF 19.2', 'Restrição de armazenamento', 'Histórico guarda apenas textos e datas, nunca arquivos binários.'),
    item('rf-19-3', 'RF 19.3', 'Consulta do histórico', 'Consulta por campanha respeitando o período informado.'),
  ]),
  item('rf-20', 'RF 20', 'Papéis e Privilégios do Avaliador', 'Cargo atribuído a apoiadores ou missionários para exercer funções de administrador nas abas operacionais do painel.', [
    item('rf-20-1', 'RF 20.1', 'Definição da role', 'Cargo concedido a apoiador ou missionário; o usuário mantém perfil público e presença na busca, e o cargo não é exibido como rótulo público.'),
    item('rf-20-2', 'RF 20.2', 'Vinculação à conta de usuário', 'Não é conta separada: usa a própria conta existente com seus dados (RF 2 ou RF 3) e credenciais habituais.'),
    item('rf-20-3', 'RF 20.3', 'Atribuição e revogação do cargo', 'Sem auto-cadastro público; conceder e revogar são exclusivos do Administrador na aba de Avaliadores (RF 18.6).'),
    item('rf-20-4', 'RF 20.4', 'Autenticação e acesso ao painel', 'Login pelo fluxo padrão da plataforma (RF 1.1); com a role ativa, o sistema exibe atalho direto para o Painel Administrativo.'),
    item('rf-20-5', 'RF 20.5', 'Funções administrativas no painel', 'Exerce funções de administrador na aprovação de missionários, em campanhas e personas, em denúncias/reativação e nas abas de conteúdos, Home, organizações, indicadores e histórico.', [
      item('rf-20-5-1', 'RF 20.5.1', 'Aprovação de missionários', 'Visualiza solicitações pendentes e aprova cadastros (RF 18.1, 18.2 e 18.3).'),
      item('rf-20-5-2', 'RF 20.5.2', 'Gerenciamento de campanhas', 'Cria, edita, publica, arquiva, exclui e duplica campanhas, associa projetos e ordena destaques (RF 18.4).'),
      item('rf-20-5-3', 'RF 20.5.3', 'Gerenciamento de denúncias e reativação', 'Consulta a aba de denunciados, avalia casos e reativa contas suspensas por acúmulo de denúncias (RF 18.5).'),
      item('rf-20-5-4', 'RF 20.5.4', 'Conteúdos, Home, organizações, indicadores e histórico', 'Mesmas funções do Administrador nas abas RF 18.7 a 18.11, inclusive Igreja Perseguida.'),
    ]),
    item('rf-20-6', 'RF 20.6', 'Restrições do avaliador', 'Sem permissão para acessar a aba de Avaliadores (RF 18.6), atribuir ou revogar o cargo de outros usuários, nem criar/alterar contas de Administrador.'),
    item('rf-20-7', 'RF 20.7', 'Registro de autoria das ações', 'Armazena usuário responsável, data e hora de cada aprovação, reativação e operação de campanha; permanece inalterado e auditável mesmo após revogação do cargo (NF 4.5).'),
    item('rf-20-7-extended', 'RF 20.7.a', 'Registro das novas ações', 'Também registra personas (inclusive retirada e expurgo), conteúdos, organizações e seções da Home, sem copiar histórias nem imagens.'),
  ]),
  item('rf-21', 'RF 21', 'Campanhas da Igreja Perseguida e Personas', 'Campanhas para cristãos perseguidos, sempre ligadas a uma agência parceira verificada, com personas que protegem identidades.', [
    item('rf-21-1', 'RF 21.1', 'Definição', 'Tipo de campanha criado só por Administrador ou Avaliador; a segurança das pessoas está acima da visibilidade.'),
    item('rf-21-2', 'RF 21.2', 'Vínculo obrigatório com agência', 'Exatamente uma Agência Parceira Verificada para salvar (até rascunho) e publicar; a agência envia as histórias fora da plataforma e não tem login.'),
    item('rf-21-3', 'RF 21.3', 'Campos e restrições', 'Todos os campos do RF 13.1 com datas; redirecionamento para a doação da agência; "País ou Região" opcional em texto livre; sem projetos nem missionários.'),
    item('rf-21-4', 'RF 21.4', 'Personas', 'Exclusivas deste tipo de campanha; zero ou mais por campanha; não são usuários nem perfis.', [
      item('rf-21-4-1-rules', 'RF 21.4.1', 'Regras gerais', 'Pertencem só à sua campanha, têm página própria vinculada a ela e continuam no histórico quando ela é arquivada.'),
      item('rf-21-4-2', 'RF 21.4.2', 'Campos da persona', 'Nome narrativo, história, imagem ilustrativa ou autorizada pela agência, País ou Região e tipo de representação (isFictional).'),
      item('rf-21-4-3', 'RF 21.4.3', 'Proteção de identidade', 'A identidade real nunca é armazenada, em nenhum campo, log ou metadado.'),
      item('rf-21-4-4-cards', 'RF 21.4.4', 'Cards de persona', 'Cards empilhados verticalmente na página da campanha, com imagem, nome, rótulo, local, trecho e "Ler história".'),
      item('rf-21-4-5', 'RF 21.4.5', 'Página da persona', 'URL aninhada à campanha, cabeçalho da campanha com "Voltar", história completa, compartilhamento, outras personas e doação da agência.'),
      item('rf-21-4-6', 'RF 21.4.6', 'URL de persona indisponível', 'Retirada, expurgada ou com campanha não publicada: "Esta história não está mais disponível", com link para a campanha se publicada.'),
    ]),
    item('rf-21-5', 'RF 21.5', 'Exibição da campanha', 'Pública como as demais: Área da Igreja Perseguida, Página de Campanhas, Home e página própria; fora da exploração de projetos.'),
    item('rf-21-6', 'RF 21.6', 'Retirada emergencial e expurgo', 'Retira do ar na hora a campanha ou uma persona e apaga para sempre história e imagem, mantendo só nome narrativo e datas.'),
  ]),
  item('rf-22', 'RF 22', 'Conteúdos', 'Entidade central Content para todo conteúdo editorial, criada só por Administrador ou Avaliador.', [
    item('rf-22-1', 'RF 22.1', 'Entidade central de conteúdo', 'Um único Content para todos os formatos, separado das Postagens dos missionários.'),
    item('rf-22-2', 'RF 22.2', 'Tipos de conteúdo', 'ARTICLE, VIDEO e MATERIAL (só links externos), EVENT, TRAINING, LETTER, REPORT e PRAYER_REQUEST.'),
    item('rf-22-3', 'RF 22.3', 'Visibilidade', 'Todo conteúdo publicado é público, inclusive para visitantes.'),
    item('rf-22-4-lifecycle', 'RF 22.4', 'Ciclo de vida e destaque', 'Rascunho, Agendado, Publicado e Arquivado; "em destaque" quando selecionado numa seção Destaques da Home.'),
    item('rf-22-5', 'RF 22.5', 'Eventos e treinamentos externos', 'Divulgação com link externo; arquivamento automático depois da data de término.'),
    item('rf-22-6', 'RF 22.6', 'Interações', 'Curtir, compartilhar e "Estou orando"; sem comentários.', [
      item('rf-22-6-1', 'RF 22.6.1', 'Curtidas', 'Usuários autenticados curtem e descurtem; visitantes recebem o alerta de cadastro.'),
      item('rf-22-6-2', 'RF 22.6.2', 'Compartilhamento', 'URL própria e botão de compartilhar para qualquer pessoa.'),
      item('rf-22-6-3', 'RF 22.6.3', '"Estou orando"', 'Marcar e desmarcar em Pedidos de Oração; total público; quem ora nunca é exibido.'),
    ]),
    item('rf-22-7', 'RF 22.7', 'Área de Conteúdos', 'Listagem paginada dos conteúdos publicados com filtro por tipo.'),
    item('rf-22-8', 'RF 22.8', 'Formulário de criação e edição', 'Escolhe o tipo e preenche campos comuns e específicos na aba Conteúdos do painel.', [
      item('rf-22-8-1', 'RF 22.8.1', 'Campos comuns', 'Título até 150 caracteres, resumo até 300, capa (exceto pedidos de oração), classificação Igreja Perseguida e rascunho, publicar ou agendar.'),
      item('rf-22-8-2', 'RF 22.8.2', 'Editor de texto rico', 'Artigos, cartas e relatórios com títulos, negrito, itálico, listas, citação, links e imagens; até 1.500 palavras.'),
      item('rf-22-8-3', 'RF 22.8.3', 'Links', 'Links no texto e lista opcional de "Links relacionados"; externos abrem em nova aba.'),
      item('rf-22-8-4', 'RF 22.8.4', 'Campos por tipo', 'Autor livre no artigo; link no vídeo e no material; evento com datas, modalidade, local, organização, link e gratuito/pago; treinamento com datas opcionais e carga horária.'),
      item('rf-22-8-5', 'RF 22.8.5', 'Edição de conteúdo publicado', 'Alteração vai ao ar na hora e a página mostra "Atualizado em {data}".'),
      item('rf-22-8-6', 'RF 22.8.6', 'Exclusão de conteúdo', 'Exclui qualquer conteúdo com confirmação; some de listas, busca e Home, e a ação fica no histórico.'),
    ]),
  ]),
  item('rf-23', 'RF 23', 'Área da Igreja Perseguida', 'Área dedicada que reúne conteúdos classificados e campanhas da Igreja Perseguida.', [
    item('rf-23-1', 'RF 23.1', 'Página dedicada', 'Conteúdos com a classificação e campanhas publicadas, com filtro por tipo.'),
    item('rf-23-2', 'RF 23.2', 'Classificação de conteúdos', 'Flag isPersecutedChurch no Content, sem entidade separada.'),
    item('rf-23-3', 'RF 23.3', 'Proteção de identidades nos conteúdos', 'Mesmas regras das personas: autoria anonimizada ou narrativa, local até país, imagens ilustrativas ou autorizadas.'),
    item('rf-23-4', 'RF 23.4', 'Retirada emergencial e expurgo', 'Retira do ar e expurga conteúdos da Igreja Perseguida, mantendo só título, tipo e datas.'),
  ]),
  item('rf-24', 'RF 24', 'Página Inicial Administrável', 'Tela após o login e pelo botão "Conhecer a plataforma", montada por seções configuradas no painel, com o feed no final.', [
    item('rf-24-1', 'RF 24.1', 'Seções configuráveis', 'HomeSection com tipo, título, posição, ativo e configuração, sem depender de código.'),
    item('rf-24-2-sections', 'RF 24.2', 'Tipos de seção', 'Cada seção é de um tipo de conteúdo, de Campanhas, de Igreja Perseguida ou Destaques (seleção livre de qualquer conteúdo).', [
      item('rf-24-2-sections-mode', 'RF 24.2.1', 'Modo automático ou manual', 'Automático mostra os mais recentes do tipo; manual escolhe e ordena itens do tipo; Destaques é sempre manual.'),
      item('rf-24-2-sections-config', 'RF 24.2.2', 'Configuração da seção', 'Título editável, 3 a 12 itens, ativa ou inativa, tipo repetível; itens despublicados somem sozinhos.'),
      item('rf-24-2-sections-campaign', 'RF 24.2.3', 'Campanha em Destaque nos Destaques', 'A campanha marcada como Campanha em Destaque entra sozinha como primeiro card fixo da primeira seção Destaques, ocupando uma vaga; campanhas não entram manualmente.'),
    ]),
    item('rf-24-3-fixed-feed', 'RF 24.3', 'Feed fixo no final', 'Sempre por último e sem poder ser removido; mostra quem o usuário segue ou, para visitantes e quem não segue ninguém, as postagens públicas recentes.'),
    item('rf-24-4', 'RF 24.4', 'Acesso pela landing page', 'Botão "Conhecer a plataforma" leva o visitante à Página Inicial em modo de leitura.'),
    item('rf-24-5', 'RF 24.5', 'Edição, pré-visualização e publicação', 'Alterações ficam em rascunho, podem ser pré-visualizadas, vão ao ar com "Publicar alterações" e a versão anterior pode ser restaurada.'),
  ]),
  item('rf-25', 'RF 25', 'Agências Missionárias e Organizações', 'Agências e comunidades de fé como registros, sem login, com status de verificação.', [
    item('rf-25-1', 'RF 25.1', 'Organizações', 'Agências e comunidades de fé são registros sem conta nem acesso à plataforma.'),
    item('rf-25-2', 'RF 25.2', 'Agência Parceira Verificada', 'Nasce "Não verificada"; Administrador ou Avaliador concede ou remove o status; só verificadas podem ir para campanhas.'),
    item('rf-25-3', 'RF 25.3', 'Exibição', 'A página da campanha mostra nome e website da agência.'),
    item('rf-25-4', 'RF 25.4', 'Associação de missionários', 'Administrador ou Avaliador pode alterar a agência de um missionário.'),
  ]),
];

export const nonFunctionalRequirements: RequirementNode[] = [
  item('rnf-1', 'NF.1', 'Segurança', 'Proteção de dados, privacidade e comunicação segura.', [
    item('rnf-1-1', 'NF 1.1', 'Criptografia de dados sensíveis', 'Hash forte para senhas e AES-256 para dados bancários.'),
    item('rnf-1-2', 'NF 1.2', 'Conformidade com a LGPD', 'Direito ao esquecimento, exportação e tratamento de dados sensíveis.'),
    item('rnf-1-3', 'NF 1.3', 'Proteção contra força bruta', 'Rate limiting e bloqueio temporário em autenticação.'),
    item('rnf-1-4', 'NF 1.4', 'Comunicação segura', 'HTTPS com TLS 1.2 ou superior e certificados válidos.'),
    item('rnf-1-5', 'NF 1.5', 'Proteção de identidades da Igreja Perseguida', 'Sem campos de identidade real, remoção de metadados EXIF/GPS, expurgo efetivo com invalidação de cache, retirada em até 1 minuto e logs sem conteúdo sensível.'),
  ]),
  item('rnf-2', 'NF.2', 'Desempenho', 'Carregamento eficiente e capacidade de crescimento.', [
    item('rnf-2-1', 'NF 2.1', 'Otimização de imagens', 'Compressão de até 5MB para menos de 200KB, sem perda perceptível.'),
    item('rnf-2-2', 'NF 2.2', 'Tempo de carregamento', 'Feed e exploração em menos de dois segundos nos primeiros dez itens.'),
    item('rnf-2-3', 'NF 2.3', 'Paginação e lazy loading', 'Máximo de 20 itens por requisição ou scroll infinito.'),
    item('rnf-2-4', 'NF 2.4', 'Caching de alto volume', 'Redis para comunidades, contadores e curadoria.'),
    item('rnf-2-4-invalidation', 'NF 2.4.a', 'Cache da Home e invalidação', 'Cache das seções da Home invalidado a cada alteração; retirada do ar e expurgo invalidam o cache na hora.'),
    item('rnf-2-5', 'NF 2.5', 'Escalabilidade', 'Suporta picos de mil usuários sem degradação significativa.'),
  ]),
  item('rnf-3', 'NF.3', 'Usabilidade', 'Toda mudança de estado deve ser compreensível e imediata.', [
    item('rnf-3-1', 'NF 3.1', 'Feedback visual do sistema', 'Ações como salvar, doar e postar retornam feedback em menos de 100ms.'),
  ]),
  item('rnf-4', 'NF.4', 'Manutenibilidade', 'Base modular, observável e documentada.', [
    item('rnf-4-1', 'NF 4.1', 'Arquitetura evolutiva', 'Clean Architecture ou microsserviços permitem novas features sem refatoração profunda.'),
    item('rnf-4-1-domain', 'NF 4.1.a', 'Entidades e decisões de domínio', 'Content central, Igreja Perseguida como classificação e tipo de campanha, CampaignPersona, Organization, HomeSection e AuditLog; links externos para eventos, vídeos e materiais.'),
    item('rnf-4-2', 'NF 4.2', 'Documentação da API', 'Swagger ou OpenAPI facilita manutenção e futuro app móvel.'),
    item('rnf-4-3', 'NF 4.3', 'Monitoramento de erros', 'Sentry ou GlitchTip captura exceções de front e back-end.'),
    item('rnf-4-4', 'NF 4.4', 'Alertas de erro', 'Alerta em tempo real para falhas críticas, sobretudo doações.'),
    item('rnf-4-5', 'NF 4.5', 'Traçabilidade – LGPD', 'Coleta informações contextuais no momento de falhas para diagnóstico, respeitando a privacidade dos dados.', [
      item('rnf-4-5-context', 'NF 4.5.a', 'Coleta do contexto do usuário', 'Registra ID do usuário e tipo de conta no momento da falha.'),
      item('rnf-4-5-breadcrumb', 'NF 4.5.b', 'Registro da trilha de navegação', 'Armazena breadcrumb das ações do usuário para diagnóstico.'),
      item('rnf-4-5-privacy', 'NF 4.5.c', 'Respeito à privacidade dos dados', 'Garante a proteção e privacidade dos dados em conformidade com a LGPD.'),
    ]),
  ]),
  item('rnf-5', 'NF.5', 'Confiabilidade', 'Disponibilidade, atomicidade e entregabilidade.', [
    item('rnf-5-1', 'NF 5.1', 'Disponibilidade e uptime', 'Mínimo de 99,5% e página de doação sempre acessível.'),
    item('rnf-5-2', 'NF 5.2', 'Integridade transacional', 'Falhas intermediárias geram rollback e evitam estados inconsistentes.'),
    item('rnf-5-3', 'NF 5.3', 'Integridade de e-mails', 'Serviço transacional dedicado e entrega superior a 98%.'),
  ]),
  item('rnf-6', 'NF.6', 'Portabilidade', 'A experiência deve acompanhar missionários em campo.', [
    item('rnf-6-1', 'NF 6.1', 'Responsividade móvel', 'Interfaces funcionais a partir de 320px, com atenção a postagens e perfil.'),
  ]),
];

export const allRequirements: RequirementNode[] = [...functionalRequirements, ...nonFunctionalRequirements];

export const normalizeText = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();