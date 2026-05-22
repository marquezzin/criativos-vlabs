# `domains/criativos/` — Studio de criativos Vitrine Labs

## Responsabilidade

- Listar templates de criativo disponíveis (catálogo estático em `api/templates.ts`).
- Editar um criativo: abrir um template num iframe `?embed=1`, enviar fotos via `postMessage`, exportar PNG ou salvar thumbnail na galeria.
- Galeria local de criativos salvos (`localStorage`).

## O que fica fora

- Persistência server-side de criativos. Hoje tudo vive em `localStorage` (chave `vl-gallery`). Migrar para um app Django `creatives` quando precisar compartilhar entre dispositivos.
- Edição de texto dentro do template. Os HTMLs aceitam só `set-photo`. Para texto, estender o protocolo (`set-text`) tanto no template quanto no editor.
- Autoria de templates. Templates são HTMLs estáticos versionados em `frontend/public/templates/`.

## Arquitetura: por que iframe

Os templates (`/public/templates/*.html`) renderizam num canvas 1080×1080 com lógica não-trivial de Canvas 2D (ampulheta) ou html2canvas (antes-depois). Manter como HTML embutido tem 3 ganhos:

1. **Source of truth única** — o que o usuário vê é exatamente o que será exportado.
2. **Sem reimplementação** — preserva o trabalho de tuning visual do template original.
3. **Iteração isolada** — designer mexe no HTML do template sem tocar React.

Trade-off: cross-frame postMessage adiciona um hop, e o React não consegue inspecionar o DOM do template. Aceitável dado o ganho.

## Protocolo de mensagens (parent → iframe)

```ts
{ type: 'set-photo', target: '<slot-id>', dataUrl: '<base64 png/jpeg>' }
```

Slot IDs por template estão em `api/templates.ts`. O template responde aplicando a foto ao slot correspondente.

## Protocolo de export (iframe → parent)

Todo template embutido **deve** expor:

```ts
window.renderToCanvas(scale: number): Promise<HTMLCanvasElement>
```

O Editor chama `iframe.contentWindow.renderToCanvas(2)` para gerar o PNG final ou `renderToCanvas(0.5)` para thumbnail da galeria. Templates novos precisam expor esse método na inicialização.

## Hooks públicos (via `index.ts`)

- `useTemplates()` — lista síncrona de templates (constante por enquanto).
- `useTemplate(id)` — lookup por id.
- `useGallery()` — `{ items, addItem, removeItem }` com escrita em `localStorage` e sync entre tabs via `storage` event.

## Rotas

| Path | Page |
|---|---|
| `/criativos` | `MyCreativesPage` (galeria) |
| `/criativos/biblioteca` | `LibraryPage` (catálogo) |
| `/criativos/editor/:templateId` | `EditorPage` |

`EditorPage` usa `key={templateId}` no inner para remontar limpo ao trocar de template — assim photos/name resetam sem `setState` em `useEffect`.

## Decisões

- **Iframes em previews da Library/Dashboard**: a thumbnail é o próprio template `?embed=1` em CSS scale (`var(--tpl-scale)`). Custo: N iframes em paralelo. Aceitável até a galeria/biblioteca crescer; quando crescer, gerar PNG estático no build e servir de `/templates/thumbs/`.
- **Galeria local**: `localStorage` cabe ~5MB por origem; thumbnails são JPEG 0.85 (~50KB cada), então ~100 itens. Acima disso, migrar pra IndexedDB ou backend.
- **Sem `apiClient`** (por ora): nenhum endpoint REST consumido. Quando o backend tiver `creatives`, adicionar `api/creatives.ts` usando `apiClient` do `domains/auth`.

## Layout

```
criativos/
├── CLAUDE.md
├── index.ts                                ← barrel
├── api/
│   └── templates.ts                        ← catálogo estático
├── components/
│   ├── TemplatePreview/TemplatePreview.tsx ← iframe escalado
│   ├── TemplateCard/TemplateCard.tsx       ← card com preview
│   └── PhotoDropZone/PhotoDropZone.tsx     ← upload com thumb
├── hooks/
│   ├── useTemplates.ts
│   └── useGallery.ts                       ← localStorage CRUD
├── pages/
│   ├── LibraryPage/LibraryPage.tsx
│   ├── EditorPage/EditorPage.tsx           ← iframe + uploads + export
│   └── MyCreativesPage/MyCreativesPage.tsx
└── types/index.ts
```
