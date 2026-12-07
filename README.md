# Para a minha Bebê ❤️

Site de presente: contador do tempo juntos (desde 22/04/2022), carta, "Te amo porque...", linha do tempo,
nossa música (A Cera — O Surto, pelo player do Spotify), galeria com upload de fotos e surpresas.

Visual "noite estrelada": azul-meia-noite, dourado e rosa, fotos em polaroid e tema claro opcional.

**No ar:** https://para-minha-bebe.vercel.app/

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Apelido, data de início, poema, motivos, música | `src/data/site.js` |
| Mensagens do botão surpresa | `src/data/messages.js` |
| Linha do tempo (gerada pelos aniversários de namoro) | `src/data/timeline.js` |
| Cores | `src/styles/theme.css` |

## Upload de fotos

O botão **Adicionar fotos** (na galeria) pede a senha do álbum e envia as fotos para o **Vercel Blob**.
Enquanto estiver conectado, aparece uma lixeira nas fotos para apagar.

Na Vercel o projeto precisa de:

1. **Storage → Blob** (acesso público) conectado ao projeto, com a variável `BLOB_READ_WRITE_TOKEN`.
2. A variável **`SENHA_UPLOAD`** com a senha do álbum.
3. Um novo deploy depois de criar as variáveis.
