# Como aplicar este ZIP no GitHub

1. Envie este ZIP para a raiz do repositório `Florianopolis-3D`.
2. Use **Commit changes** normalmente; a branch padrão `main` será usada.
3. O workflow atual detectará e extrairá o ZIP, copiará o conteúdo de `floripa-3d/` para a raiz e publicará.
4. Não envie um segundo ZIP ao mesmo tempo.
5. Não apague arquivos antigos manualmente.
6. A pasta `.github/` não vem neste pacote de propósito: o `publicar.yml` já configurado no seu repositório deve ser preservado.
7. Confira em Actions se `Publicar` terminou verde.

**Atenção:** este pacote é a base de arquitetura/especificação e preserva o protótipo anterior. A publicação dele não significa que as novas animações, o HUD redesenhado, a física final ou os assets 3D estejam prontos. Esses itens serão implementados por fases conforme `docs/ROADMAP.md`.
