# Rifa Solar

Projeto TanStack Start/Vite preparado para deploy SSR no Vercel via Nitro.

## Deploy no Vercel

1. Importe o repositorio no Vercel.
2. Confira as configuracoes do projeto:
   - Install Command: `npm ci`
   - Build Command: `npm run build:vercel`
   - Output Directory: deixe em branco. O Nitro gera `.vercel/output`.
3. Cadastre as variaveis de ambiente em `Project Settings > Environment Variables`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET` com `rifa-solar-assets`
   - `RIFA_SESSION_SECRET` com um valor longo e aleatorio
   - `VITE_ADMIN_SUPABASE_EMAIL` para marcar o email administrador

Aliases aceitos pelo backend: `SUPABASE_URL` e `SUPABASE_ANON_KEY`. Para o cliente web, mantenha tambem as variaveis `VITE_SUPABASE_*`.

## Validacao local

Antes de subir:

```bash
npm ci
npm run build:vercel
```

Com as variaveis Supabase preenchidas, voce tambem pode validar a conexao:

```bash
npm run check:supabase
```

## Observacoes

O projeto possui backend local apenas para desenvolvimento. Em producao no Vercel, use Supabase para persistir rifas, pedidos, usuarios e imagens.
