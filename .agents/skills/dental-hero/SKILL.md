---
name: dental-hero
description: >-
  Criar ou redesenhar a abertura de um site odontológico a partir de uma referência visual. Use para hero odontológico, abertura de clínica com foto ou vídeo e cartão de agendamento, ou para aplicar o estilo Cleargrin à Odontosclinic. Entrada obrigatória: referência visual enviada pelo usuário ou a composição descrita em references/composition.md.
---

# Abertura odontológica profissional

Leia `references/composition.md` para a composição aprovada. Use a referência como direção visual, não como conteúdo a copiar.

## Aplicação

1. Leia a abertura, o formulário, os tokens de estilo e os dados reais da clínica. Preserve a marca, o idioma e o destino de agendamento existentes; uma mudança visual não autoriza mudar a coleta de dados ou confirmar consultas automaticamente.
2. Disponha título e ações à esquerda, atendimento odontológico ao centro e cartão de agendamento à direita no computador. Mantenha o rosto livre de texto e campos. No celular, empilhe título, imagem/vídeo e cartão com rótulos visíveis.
3. Use os tokens existentes para verde profundo, verde suave e superfícies claras. Aplique tipografia sem serifa no título desta abertura; não altere a tipografia do restante do site sem pedido.
4. Reutilize o formulário e sua lógica. Se houver duas instâncias, gere identificadores únicos para que cada rótulo aponte para seu próprio campo. Não copie número de telefone, endereço, avaliações, logotipo ou alegações da referência.
5. Pergunte se a mídia será foto ou vídeo quando a escolha não estiver definida. Para gerar mídia, siga `media-cli`; para carregá-la, siga `media-loading`. Nunca use a captura do site de referência como imagem de fundo.
6. Para vídeo, use movimento sutil, sem som, repetição e reprodução no próprio quadro. Inclua poster, pausa/reprodução visível e não inicie automaticamente se o visitante prefere movimento reduzido. Não prometa um loop perfeito sem conferi-lo.

## Verificação

- Confira no computador e no celular: título legível, rosto desobstruído, cartão sem cortes e ausência de rolagem horizontal.
- Preencha e envie a instância da abertura; confira o destino e a mensagem gerada sem enviar mensagem real ao proprietário.
- Confira pausa/reprodução e modo de movimento reduzido. Revise os registros de erros e execute os testes existentes de agendamento.
- Informe qualquer dado provisório ou mídia gerada. Não apresente a mulher gerada como paciente real nem confirme entrega de mensagens sem prova.