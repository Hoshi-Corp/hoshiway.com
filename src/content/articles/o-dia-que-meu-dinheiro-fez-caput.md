---
title: "O dia que meu dinheiro fez “caput” (ou “esse Bamerindus…”)"
date: 2018-04-09
sections: [technology]
description: "Um e-transfer que deu errado."
origin: "First published on Medium"
source: https://medium.com/@masaruhoshi/o-dia-que-meu-dinheiro-fez-caput-ou-esse-bamerindus-2d98f3162a55
lang: pt
---

Um amigo meu estava me devendo uma grana. Falei com ele dia 02/04 e ele me pediu meu email pra poder fazer um e-transfer. Tranquilo. Faço isso há séculos e tudo bem. A semana foi corrida e insana (pra variar) e só me lembrei disso na sexta, quando lembrei que podia parar a apnéia e voltar a respirar. Chamei meu amigo no messenger e perguntei: “velho, cê chegou a fazer a transferência? eu não recebi nada”. Eis que ele responde surpreso: “cara, te mandei na segunda mesmo”.

Nesse momento, pensei comigo mesmo: “putz. maldito filtro de spam. deve ter pego a notificação do interac”. Reviro minhas caixas postais e nada. Fui no internet banking, e nada. Nenhuma entrada; só saída (infelizmente).

Nesse vai e vem com ele, ambos acabamos ligando para a Interac. Do lado dele só dizem que ele precisaria falar comigo e EU teria que verificar com eles. Do meu lado, e ligo e só consigo saber que eu havia “recebido” o dinheiro, sem nenhuma outra informação sobre horário ou banco para onde o dinheiro teria ido. Não preciso dizer que meu “sentido de aranha” já estava maluco a essa hora.

Numa última tentativa de descobrir o que poderia ter dado errado, peço para meu amigo falar com o suporte do banco dele (cujo nome não vou mencionar mas que tem 3 letras e é bem real). O suporte telefônico confirma que o dinheiro de fato saiu da conta dele e que a outra parte fez um “autodeposit” do dinheiro. Eu nunca tinha sequer ouvido falar de <em>autodeposit</em> no Interac, quanto mais configurado algo assim. Por fim, a conclusão do garoto do suporte foi “a conta de email do seu amigo foi hackeada. É a única explicação”.

<!-- picture to add: https://cdn-images-1.medium.com/max/1000/1*amptgPu-wFzS0qWShG8BgA.png | O grande buraco negro do dinheiro -->

Pessoas, eu trabalho com desenvolvimento de sistemas há anos. Troco minhas senhas pelo menos 1x/mês. Tenho tokens de verificação pra praticamente todas elas. Sou paranóico com segurança como ninguém. Aquela insinuação ao mesmo tempo mexeu com a minha índole e me deixou transtornado. Incapaz de aceitar esse fato, passei a vasculhar todos os logs da minha conta: datas de acesso, duração, tentativas de login, fui até revirar os emails mais “suspeitos”. Nada. Em mais de 12 meses, nenhum sinal. Como diabos eu poderia ter sido hackeado, se é que eu realmente havia sido?

Já desconsolado, sem entender o que teria dado errado, passo o dia vasculhando foruns de segurança e stories no reddit. Ao final do dia tenho um “estalo” e falo novamente com meu amigo. Peço para que ele me faça uma transferência de teste. Uns 2$ seriam mais que suficiente para confirmar minha suspeita. Ele prontamente o faz e como era esperado, não recebo nenhuma notificação. Mas, do lado dele, o recibo de transferência me dá uma dica do que poderia ser. Eu havia descoberto a cagada.

## A culpa é sua, senhor

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*120RqF5Dqi4gOAhWoSVSzg.png | Claro que a culpa é minha -->

Aquela sexta-feira havia sido especialmente estressante. Mas, o recibo de transferência do meu amigo finalmente me dava pistas do que havia acontecido com a transferência.

No recibo figurava meu nome, meu email, o valor da transferência e a famigerada mensagem de que o dinheiro havia sido debitado automaticamente porque o destinatário havia registrado como “auto depósito”. Tudo correto como se esperava do banco. Com exceção de um pequeno detalhe. Um campo escrito: “Registered Name” onde figurava o nome do meu instrutor de karate. Aquele momento de “WTF” me deixou ao mesmo tempo embasbacado e em completo júbilo. Eu sabia o que tinha acontecido.

Imediatamente peguei meu telefone e liguei para o meu instrutor. Perguntei: “sensei, você por acaso recebeu uma transferência de ‘tanto’ esta semana”, que foi seguidamente respondida com um “sim” com um riso contido. “Então foi você! Isso é algum presente pra mim?” Pois é. O dinheiro havia ido parar na conta dele. Como? A resposta tinha tudo a ver com a estupidez com que nosso modelo de desenvolvimento de sistemas havia chegado.

## O truque de desaparecer cagadas

<!-- picture to add: https://cdn-images-1.medium.com/max/455/1*snTXFElFuQLSFDnvZKJ6IA.png -->

Quem trabalha com tecnologia hoje em dia e começou trabalhando há 20 anos atrás sabe que tudo agora está cada vez mais voltado a processos e menos a ser criativo e inovador. Viramos praticamente repetidores das mesmas coisas ou adultos brincando com peças de LEGO um pouco mais chiques.

Pois é. Ao que parece, o grande problema com o meu dinheiro foi vítima desse sistema cada vez mais aleatório. Depois de falar com meu sensei sobre o ocorrido, resolvi falar com meu amigo e tranquilizá-lo sobre a confusão. Não preciso dizer que ele também ficou indignado com a história mas precisava ter certeza de que realmente o que eu havia contado pra ele fazia sentido. Para isso ele ligou para o banco, falou novamente com o suporte, contou toda a história e ao final, uma voz trêmula e mais baixa do que o normal sussurrou as palavras: “senhor, vou passar sua ligação para o nosso supervisor. Ele gostaria de ter uma palavra com o senhor”.

Se você aguentou a história até aqui, vou contar então o que aconteceu.  
O sistema de e-transfer do Interac funciona de maneira até inteligente e independente de bancos. Basicamente você cadastra o email ou telefone da pessoa a quem quer fazer a transferência, juntamente com uma pergunta que deve ser respondida com algo combinado entre vocês. Além disso, ele permite que você decida onde quer depositar o dinheiro em uma lista de instituições cadastradas. Simples, certo?

<!-- picture to add: https://cdn-images-1.medium.com/max/1024/1*kk8G5K2DZCDYw64fjSmTjw.png | Cadê o dinheiro que tava aqui? -->

Mas, ao que tudo indica, quem recebe transferências frequentes de outras pessoas acha esse procedimento chato. Por causa disso, o citado banco do meu amigo resolveu criar uma forma de facilitar a vida das pessoas com um chamado sistema de auto depósito. Nele você é capaz de configurar um dado remetente e sempre que receber dinheiro dessa pessoa seu dinheiro é automaticamente depositado, sem precisar nem mesmo ver seu email, provavelmente fazendo uso de alguma API ou biblioteca disponibilizada pela Interac. Pessoas, estamos falando de dinheiro e testar nunca é demais nesse negócio. Mas, provavelmente movido pela pressa de entregar soluções cada vez mais inovadoras, alguém esqueceu desse detalhe.

O que aconteceu foi que, meu sensei foi capaz de cadastrar o auto depósito informando o meu email como remetente. Mas, ao invés de funcionar como eu havia descrito o sistema simplesmente se tornou o maior furo de segurança que eu vi ultimamente desde que surgiu o SQL injection. Qualquer email que fosse informado nesse campo funcionaria como um “funil automático” de transferências. Ou seja, era possível cadastrar <strong>QUALQUER</strong> endereço de email ali de qualquer pessoa e, quando alguém tentasse enviar dinheiro para aquele endereço de email, o dinheiro iria cair na sua conta. Veja bem, eu disse <strong>QUALQUER</strong> endereço. E o pior? Não tinha confirmação nenhuma. Bastava entrar o email do seu amigo, vizinho, tio, do secretário da justiça ou do primeiro ministro e tudo iria funcionar.

Se eu estou inventando? Eu gostaria que sim, mas foi basicamente o que confirmou o superior do rapaz do suporte desse banco. Isso realmente aconteceu há alguns meses atrás e eles descobriram um pouco depois que a bomba já estava no ar. Aparentemente no caso deles isso é um pouco menos trágico já que o remetente do dinheiro também precisaria ter uma conta no mesmo banco para que o dinheiro fosse “sugado” para esse buraco negro.  
E o cara ainda teve a cara de pau de dizer que a minha conta tinha sido hackeada…
