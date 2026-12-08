# Deploy — Coolify na VPS Hostinger

O projeto sobe como **imagem Docker** (Next.js `output: "standalone"`, Node 24 Alpine,
usuário sem root, porta 3000, healthcheck em `/robots.txt`).

## Antes de publicar

- [ ] `app/privacidade/page.tsx`: trocar os dois `[PREENCHER]` (data e nome do encarregado).
- [ ] Depoimentos: a Clara confirmou com cada noiva o uso do primeiro nome (`content/site.ts`).
- [ ] Foto do hero em resolução maior (substituir `assets/fotos/clara-noiva.jpg`, mesmo nome).

## 1. Código num repositório Git

O Coolify constrói a partir de um repositório. Crie um repositório **privado** no GitHub e envie o projeto
(`.gitignore` já deixa de fora `node_modules`, `.next`, `.env*`, `_versao-anterior` e `.claude`).

## 2. DNS (no painel do domínio)

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` | IP da VPS |
| A | `www` | IP da VPS |

## 3. Recurso no Coolify

1. **Projects → + New → Resource → Private Repository (with GitHub App)** e escolha o repositório.
2. **Build Pack:** `Dockerfile` (o arquivo está na raiz).
3. **Ports Exposes:** `3000`.
4. **Domains:** `https://seudominio.com.br,https://www.seudominio.com.br`
   (o Coolify emite o SSL via Let's Encrypt; em *Redirect* escolha "www → non-www").
5. **Environment Variables:**
   - `NEXT_PUBLIC_SITE_URL` = `https://seudominio.com.br` — marque **Build Variable / Available at Buildtime**.
     Sem ela o build **falha de propósito**, para não publicar canonical/sitemap apontando para localhost.
6. **Deploy.**

## 4. Conferir depois do deploy

```
https://seudominio.com.br/            200
https://seudominio.com.br/robots.txt  "Sitemap: https://seudominio.com.br/sitemap.xml"
https://seudominio.com.br/sitemap.xml
https://seudominio.com.br/llms.txt
https://seudominio.com.br/privacidade
```

E rodar o PageSpeed **mobile** na URL final.

## Observação: build local nesta máquina

O antivírus Norton intercepta HTTPS, e o container não confia no certificado dele, então `npm ci`
e o download das Google Fonts falham no `docker build` local. Na VPS isso não acontece. Para testar
aqui, use uma cópia do Dockerfile que injete `C:\ProgramData\Norton\Antivirus\wscert.pem`
(`NODE_EXTRA_CA_CERTS` + anexar em `/etc/ssl/certs/ca-certificates.crt`). Não coloque isso no Dockerfile do projeto.
