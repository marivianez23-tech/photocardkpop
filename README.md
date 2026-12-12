# K-pop Club

Landing page estática com imagens e fontes locais. Não requer instalação.

## Antes de vender

1. Abra config.js e cole os três links HTTPS entre aspas. Salve o arquivo.
   - basico recebe o checkout de R$ 10,00.
   - premium recebe o checkout normal de R$ 27,00.
   - oferta recebe o checkout do Premium com preço de R$ 19,90. O upgrade e a roleta compartilham este link.
2. Crie o preço de R$ 19,90 na plataforma de pagamento e vincule a mesma entrega do Premium. A página não modifica o preço do checkout. Configure o acesso digital e o atendimento após a compra.
3. Confirme a garantia de 30 dias adotada da LP Bottons e ajuste diasGarantia se necessário. Confira os direitos de uso comercial e distribuição dos arquivos, fotos de artistas e imagens de terceiros antes de publicar. Use imagens próprias ou licenciadas em assets quando necessário.
4. Confira a divisão da entrega abaixo e faça uma compra de teste de cada plano. Links vazios ou inválidos abrem um aviso de prévia. Os parâmetros utm_*, src, sck, fbclid, gclid e ttclid passam ao checkout quando não estiverem no link.
5. O ZIP só contém o site e as amostras públicas. Mantenha o produto completo em uma área de acesso reservado.

## Entregas sugeridas

- Básico inclui o vídeo de impressão e 29 PDFs de Boy groups, Girl groups e Especiais. São 25 coleções e 375 páginas, incluindo versos.
- Premium inclui todo o Básico e mais 14 PDFs de BTS Tour Arirang e 10 de Photocards adicionais. São 336 páginas extras, totalizando 711 páginas de photocards. Inclua também os PDFs de caixinhas para photocards e livro de colorir BTS.
- A oferta não anuncia os quatro bônus com restrição expressa de redistribuição, os materiais sobre calendários ou as promessas de venda. As demais licenças não foram verificadas.

## Publicação

Extraia o ZIP. Envie os arquivos e a pasta assets para a raiz do repositório no GitHub, com index.html na raiz. Na Vercel, importe o repositório, selecione Other e mantenha a raiz como diretório do site, sem comando de build. Na versão hospedada, confirme os destinos e os preços dos três checkouts.

## Teste da roleta promocional

No computador, espere três segundos e leve o cursor para fora pelo topo. No celular, navegue por mais de nove segundos, desça pelo menos uma tela e deslize de volta até perto do topo. O desconto é garantido e o giro sempre termina no Premium de R$ 19,90. A roleta aparece uma vez por sessão e não intercepta o botão voltar. Para repetir, abra uma nova sessão anônima. Em config.js, roleta pode ser false para desativar.

## Arquivos

- index.html contém textos e estrutura.
- style.css controla cores e apresentação.
- app.js controla a galeria, planos, checkout e roleta.
- assets/colecao.webp é a foto principal fornecida. As capas cover*.webp e os exemplos brasil.webp, show.webp, jimin.webp e tae.webp vêm da página de referência k-pop-card-studio.netlify.app. As amostras sample* e imagens da seção de impressão usam os PDFs da coleção.
- A prévia HTML fornecida à parte funciona offline. Ela é uma cópia independente. Depois de alterar config.js, abra index.html na pasta extraída para ver a configuração atualizada.
