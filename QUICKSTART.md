# Guia Rápido de Execução

## Passo 1: Iniciar o Backend

Navegue até a pasta do backend:

```bash
cd C:\develop\project-fullstack-infet\trabalho_final_react_noite-main
```

Execute o backend Spring Boot:

### Opção A: Maven Wrapper (Recomendado)
```bash
# Windows
mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

### Opção B: Maven Instalado
```bash
mvn spring-boot:run
```

### Opção C: JAR Compilado
```bash
mvn clean package
java -jar target/cars-0.0.1-SNAPSHOT.jar
```

O backend estará rodando em: **http://localhost:8080**

Endpoints disponíveis:
- API: http://localhost:8080/api
- Console H2: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:db`
  - User: `sa`
  - Password: (deixe em branco)

## Passo 2: Iniciar o Frontend

Em um novo terminal, navegue até a pasta do frontend:

```bash
cd C:\develop\project-fullstack-infet\frontend-carros
```

Execute o frontend Next.js:

```bash
npm run dev
```

O frontend estará rodando em: **http://localhost:3000**

## Passo 3: Testar a Aplicação

1. Acesse http://localhost:3000
2. Você será redirecionado para `/login`
3. Use as credenciais de teste:
   - **Email**: alice@acme.com (ou qualquer outro do data.sql)
   - **Senha**: senha123

## Usuários Disponíveis (Backend)

Conforme `data.sql`:
- alice@acme.com / senha123
- bob@acme.com / senha123
- charlie@acme.com / senha123
- diana@acme.com / senha123
- eve@acme.com / senha123

## Testando Funcionalidades

### 1. Login
- Faça login com qualquer usuário acima
- Você será redirecionado para `/carros`

### 2. Listagem de Carros
- Veja a lista com 130+ carros
- Use a paginação (10, 20, 50 por página)
- Navegue entre as páginas

### 3. Busca/Filtros
- Busque por modelo: "Civic"
- Busque por fabricante: "Honda"
- Busque por país: "Japão"
- Combine múltiplos filtros
- Clique em "Limpar" para resetar

### 4. Criar Novo Carro
- Clique em "Novo Carro"
- Preencha o formulário:
  - Modelo: Corolla
  - Fabricante: Toyota
  - Ano: 2024
  - Potência: 140
  - Cor: Prata
  - País: Japão
- Clique em "Criar"
- Veja o novo carro na lista

### 5. Editar Carro
- Clique em "Editar" em qualquer carro
- Altere informações
- Clique em "Atualizar"
- Veja as alterações refletidas

### 6. Excluir Carro
- Clique em "Excluir" em qualquer carro
- Confirme a exclusão
- Veja o carro removido da lista

### 7. Exportar CSV
- Clique em "Exportar CSV"
- Arquivo será baixado automaticamente
- Abra com Excel ou editor de texto

### 8. Perfil do Usuário
- Clique no avatar no canto superior direito
- Selecione "Meu Perfil"
- Veja suas informações

### 9. Logout
- Clique no avatar
- Selecione "Sair"
- Você será redirecionado para login

## Verificando Erros

### Console do Navegador (F12)
- Verifique erros de JavaScript
- Monitore requisições de rede
- Veja logs de autenticação

### Terminal do Backend
- Veja logs SQL
- Monitore requisições HTTP
- Verifique erros de validação

### Terminal do Frontend
- Veja erros de compilação
- Monitore hot reload

## Portas Utilizadas

- **Backend**: 8080
- **Frontend**: 3000
- **H2 Console**: 8080

## Problemas Comuns

### Porta 8080 em uso
```bash
# Windows - encontrar processo
netstat -ano | findstr :8080
taskkill /PID [PID] /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Porta 3000 em uso
```bash
# Próxima porta disponível será usada automaticamente
# Ou mude no package.json: "dev": "next dev -p 3001"
```

### Erro de CORS
- Verifique se backend está rodando
- Confirme URL da API no `.env.local`
- Backend já está configurado para aceitar todas as origens

### Erro 401 (Não Autorizado)
- Faça logout e login novamente
- Limpe localStorage do navegador (F12 → Application → Local Storage)
- Verifique se token está sendo enviado (F12 → Network → Headers)

### Carros não aparecem
- Verifique se backend está rodando
- Teste endpoint diretamente: http://localhost:8080/api/carros
- Veja console do navegador para erros

## Comandos Úteis

### Backend
```bash
# Compilar sem rodar testes
mvn clean package -DskipTests

# Limpar cache Maven
mvn clean

# Ver dependências
mvn dependency:tree
```

### Frontend
```bash
# Instalar dependências
npm install

# Limpar cache do Next.js
rm -rf .next

# Verificar tipos TypeScript
npm run type-check

# Rodar linter
npm run lint

# Build de produção
npm run build
```

## Estrutura de Dados

### Carro (Exemplo JSON)
```json
{
  "id": 1,
  "modelo": "Civic",
  "fabricante": "Honda",
  "ano": 2024,
  "cor": "Preto",
  "cavalosDePotencia": 158,
  "pais": "Japão"
}
```

### Usuário (Exemplo JSON)
```json
{
  "id": 1,
  "email": "alice@acme.com",
  "nome": "Alice Silva",
  "cargo": "Desenvolvedora",
  "avatar": "https://i.pravatar.cc/150?img=1"
}
```

### Token JWT (Exemplo)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Testando Endpoints Diretamente

### Usando cURL

#### Login
```bash
curl -X POST http://localhost:8080/api/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@acme.com","password":"senha123"}'
```

#### Listar Carros (com token)
```bash
curl -X GET http://localhost:8080/api/carros \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "page: 0" \
  -H "size: 10"
```

### Usando Postman/Insomnia

As collections estão em:
- `trabalho_final_react_noite-main/collections/postman.json`
- `trabalho_final_react_noite-main/collections/Insomnia_2024-12-18.yaml`

## Performance

### Desenvolvimento
- Hot reload: ~100-500ms
- Build inicial: ~2-5s
- Requisições API: ~50-200ms

### Produção
- Build: ~10-30s
- First load: <1s
- Navegação: <100ms

## Próximos Passos

1. ✅ Ambiente funcionando
2. ✅ CRUD completo testado
3. ✅ Autenticação validada
4. ⏭️ Fazer deploy no Vercel (ver DEPLOY.md)
5. ⏭️ Apresentar projeto

## Atalhos de Teclado

- **Ctrl + C**: Parar servidor
- **F5**: Recarregar página
- **F12**: Abrir DevTools
- **Ctrl + Shift + R**: Limpar cache e recarregar

## Dicas

1. Mantenha ambos os servidores rodando simultaneamente
2. Use abas separadas do terminal
3. Monitore logs de ambos
4. Teste cada funcionalidade após alterações
5. Limpe o cache se algo não atualizar

Pronto! Você agora tem um guia completo para executar e testar a aplicação localmente. 🚀
