# Guia de Deploy no Vercel

Este guia fornece instruções passo a passo para realizar o deploy do frontend no Vercel.

## Pré-requisitos

- Conta no GitHub (gratuita)
- Conta no Vercel (gratuita)
- Git instalado
- Projeto commitado em um repositório Git

## Passo 1: Preparar o Repositório Git

Se ainda não inicializou o Git:

```bash
cd frontend-carros
git init
git add .
git commit -m "feat: implementação completa do frontend"
```

## Passo 2: Criar Repositório no GitHub

1. Acesse https://github.com
2. Clique em "New repository"
3. Nomeie como `frontend-carros-infet`
4. Não inicialize com README (já temos)
5. Clique em "Create repository"

## Passo 3: Push para o GitHub

```bash
git remote add origin https://github.com/SEU_USUARIO/frontend-carros-infet.git
git branch -M main
git push -u origin main
```

## Passo 4: Deploy no Vercel

### Opção A: Via Interface Web

1. Acesse https://vercel.com
2. Faça login com sua conta GitHub
3. Clique em "Add New..." → "Project"
4. Importe o repositório `frontend-carros-infet`
5. Configure o projeto:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

6. Adicione variável de ambiente:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: URL da API (escolha uma opção):
     - API local: `http://localhost:8080/api` (apenas para testes)
     - API fornecida pela INFET: (se disponível)
     - API própria em produção: (se você fez deploy do backend)

7. Clique em "Deploy"

### Opção B: Via Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd frontend-carros
vercel

# Adicionar variável de ambiente
vercel env add NEXT_PUBLIC_API_URL
```

## Passo 5: Configurar Variáveis de Ambiente

Depois do primeiro deploy:

1. Acesse o dashboard do Vercel
2. Selecione seu projeto
3. Vá em "Settings" → "Environment Variables"
4. Adicione:
   - **NEXT_PUBLIC_API_URL**: URL da sua API backend

## Passo 6: Verificar Deploy

1. Acesse a URL fornecida pelo Vercel (ex: `https://frontend-carros-infet.vercel.app`)
2. Teste o login
3. Verifique se as operações CRUD funcionam
4. Teste a exportação CSV

## Opções de API Backend para Produção

### Opção 1: API Fornecida pela INFET
Se a instituição forneceu uma API em produção, use essa URL.

### Opção 2: Deploy do Backend no Railway (Gratuito)

1. Acesse https://railway.app
2. Faça login com GitHub
3. Crie novo projeto
4. Conecte o repositório do backend
5. Configure variáveis de ambiente
6. Deploy automático
7. Copie a URL gerada
8. Use no `NEXT_PUBLIC_API_URL`

### Opção 3: Deploy do Backend na AWS

Siga o guia da AWS para deploy de Spring Boot.

### Opção 4: Usar Backend Local (Apenas para Testes)

**⚠️ ATENÇÃO**: O backend local não funcionará com o frontend em produção devido a CORS e acessibilidade.

## Problemas Comuns

### CORS Error
- Certifique-se que o backend permite requisições da origem do Vercel
- Configure CORS no Spring Boot:
```java
@CrossOrigin(origins = "https://seu-frontend.vercel.app")
```

### API não responde
- Verifique se a URL da API está correta
- Teste a API diretamente no navegador
- Confirme que a API está acessível publicamente

### Erro 401 após login
- Limpe o localStorage
- Verifique se o token JWT está sendo enviado
- Confirme validade do token

## Deploy Automático

Após configuração inicial:

1. Faça alterações no código
2. Commit e push para o GitHub:
```bash
git add .
git commit -m "feat: nova funcionalidade"
git push
```

3. Vercel detecta e faz deploy automático
4. Aguarde 1-2 minutos
5. Verifique a nova versão na URL

## Comandos Úteis

```bash
# Ver status do projeto
vercel inspect

# Ver logs
vercel logs

# Remover projeto
vercel remove

# Redeploy
vercel --prod
```

## Configuração de Domínio Customizado (Opcional)

1. No Vercel, vá em "Settings" → "Domains"
2. Adicione seu domínio
3. Configure DNS conforme instruções
4. Aguarde propagação

## Monitoramento

O Vercel fornece:
- Analytics de performance
- Logs de build e runtime
- Métricas de uso
- Alertas de erro

Acesse em: Dashboard → Seu Projeto → Analytics

## Rollback

Se algo der errado:

1. Acesse "Deployments"
2. Encontre deploy anterior funcional
3. Clique em "..." → "Promote to Production"

## Checklist Final

- [ ] Repositório Git criado e atualizado
- [ ] Deploy realizado no Vercel
- [ ] Variável NEXT_PUBLIC_API_URL configurada
- [ ] Login funcionando
- [ ] CRUD de carros funcionando
- [ ] Exportação CSV funcionando
- [ ] Layout responsivo testado
- [ ] Sem erros no console
- [ ] Performance aceitável

## URLs de Referência

- Vercel Docs: https://vercel.com/docs
- Next.js Deploy: https://nextjs.org/docs/deployment
- Railway: https://railway.app
- GitHub: https://github.com

## Suporte

Em caso de dúvidas:
1. Verifique os logs no Vercel
2. Consulte a documentação do Next.js
3. Revise o README.md do projeto
