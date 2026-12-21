// Situação, objetivo e dica: cada exercício pode ser entendido sozinho.
const praticaClara = [
[
['Edna comprou duas caixas de lápis para a escola. Dentro de cada caixa há exatamente 5 lápis.','Quantos lápis há nas duas caixas juntas?','Imagine as duas caixas abertas. Conte os 5 lápis da primeira e depois os 5 da segunda.','lápis'],
['Você tem 12 balas e quer repartir todas entre 4 amigas. Todas devem receber a mesma quantidade.','Quantas balas cada amiga receberá?','Distribua uma bala por amiga de cada vez até acabarem.','balas'],
['Na sua mesa há 4 saquinhos com 3 balas em cada um. Fora dos saquinhos, há mais 2 balas soltas.','Quantas balas há na mesa ao todo?','Conte primeiro as balas dos saquinhos. Depois acrescente as duas soltas.','balas']
], [
['Para sair, você pode usar uma camiseta roxa e escolher entre 3 calças diferentes. Cada combinação deve ter uma camiseta e uma calça.','Quantas combinações de roupa diferentes você consegue montar?','Mantenha a camiseta roxa e troque apenas a calça.','combinações'],
['Uma lanchonete oferece 2 tipos de pão e 2 tipos de recheio. Para montar um sanduíche, o cliente escolhe um pão e um recheio. Todos podem ser combinados.','Quantos sanduíches diferentes podem ser montados?','Liste os recheios possíveis para o primeiro pão e depois para o segundo.','sanduíches'],
['Você tem 2 camisetas de cores diferentes e 3 calças diferentes. Para cada roupa, escolha exatamente uma camiseta e uma calça.','Quantas combinações de roupa diferentes pode montar?','Conte as combinações da primeira camiseta e depois as da segunda.','combinações']
], [
['Há 3 camisetas e 2 shorts diferentes no seu guarda-roupa. Você quer vestir uma camiseta e um short. Qualquer camiseta combina com qualquer short.','Quantos conjuntos diferentes você pode montar?','Para cada camiseta, existem duas escolhas de short.','conjuntos'],
['Em uma papelaria há 4 modelos de caneta azul e 2 modelos de caneta preta. Você vai comprar somente uma caneta. Os modelos são todos diferentes.','De quantos modelos você pode escolher a sua caneta?','Você não vai formar um par. Junte as duas listas de modelos.','modelos'],
['Uma lanchonete vende 2 tipos de pão, 3 recheios e 2 bebidas. Um pedido contém exatamente um pão, um recheio e uma bebida. Todas as combinações são permitidas.','Quantos pedidos diferentes podem ser feitos?','Primeiro conte os sanduíches. Para cada sanduíche, há duas bebidas possíveis.','pedidos']
], [
['Você está criando uma senha de dois algarismos. Em cada posição pode usar apenas 1 ou 2. É permitido repetir, como na senha 11, e 12 é diferente de 21.','Quantas senhas diferentes podem ser criadas?','Liste as senhas começando com 1 e depois as começando com 2.','senhas'],
['Um cadeado usa uma senha de dois algarismos. Você pode escolher entre 1, 2 e 3, mas não pode repetir o mesmo algarismo. A ordem importa.','Quantas senhas diferentes são possíveis?','Depois de escolher o primeiro algarismo, quantas opções sobram para o segundo?','senhas'],
['Ana, Bia e Edna vão participar de uma brincadeira em duplas. Cada dupla tem duas meninas diferentes. A dupla Ana e Bia é a mesma que Bia e Ana.','Quantas duplas diferentes podem ser formadas?','Liste as duplas que têm Ana. Depois veja se existe alguma sem Ana.','duplas']
], [
['Há 10 morangos em um prato. Você quer guardar exatamente a metade para comer mais tarde.','Quantos morangos você deve guardar?','Separe os morangos em dois grupos iguais.','morangos'],
['Uma caixa contém 20 chocolates. Você quer separar um quarto (1/4) dos chocolates para sua irmã.','Quantos chocolates correspondem a um quarto da caixa?','Divida os chocolates em quatro grupos iguais. Escolha um desses grupos.','chocolates'],
['Uma pizza está cortada em quatro fatias iguais. Você comeu duas fatias, ou seja, metade da pizza.','Qual fração abaixo representa as duas fatias de um total de quatro?','O número de cima conta as fatias escolhidas e o de baixo conta todas as fatias.','']
], [
['Em uma ficha de cadastro você encontra informações diferentes sobre uma pessoa. Grandeza é algo que pode ser medido ou contado por meio de números.','Qual das informações abaixo é uma grandeza que pode ser medida?','Pense em qual opção pode ser expressa em unidades de medida.',''],
['Para fazer um bolo, uma receita usa 2 ovos. Você quer preparar 3 bolos iguais, usando a mesma quantidade de ovos em cada um.','Quantos ovos você vai precisar para os três bolos?','Repita a quantidade de ovos de um bolo três vezes.','ovos'],
['Uma receita usa 2 copos de leite para 3 copos de farinha. Você quer aumentar a receita sem alterar essa relação de 2 para 3.','Qual razão abaixo equivale a 2/3?','Multiplique o número de cima e o de baixo pelo mesmo número.','']
], [
['Uma papelaria vende canetas por R$ 3 cada, sem desconto. Você quer comprar 4 canetas iguais.','Quanto você pagará pelas quatro canetas?','Some o preço de uma caneta quatro vezes.',''],
['Dois copos de suco iguais custam R$ 8 juntos. Os dois têm o mesmo preço.','Qual é o preço de apenas um copo de suco?','Reparta os 8 reais igualmente entre os dois copos.',''],
['Dois copos de suco custam R$ 8 juntos. Todos os copos têm o mesmo preço e não há desconto. Você quer comprar 5 copos.','Quanto custarão os cinco copos de suco?','Descubra primeiro o preço de um copo. Depois calcule o preço dos cinco.','']
], [
['Uma pessoa demora 8 horas para organizar uma sala. Agora duas pessoas vão organizar a mesma sala juntas, dividindo o trabalho igualmente e trabalhando no mesmo ritmo.','Em quantas horas as duas pessoas terminarão o trabalho?','Cada pessoa fará metade da tarefa. O tempo deve diminuir, não aumentar.',''],
['Duas torneiras iguais, abertas juntas, enchem um tanque vazio em 6 minutos. Agora imagine o mesmo tanque vazio sendo enchido com apenas uma dessas torneiras.','Quanto tempo uma torneira sozinha levará para encher o tanque?','Com metade das torneiras, entra metade da água por minuto.',''],
['Três pessoas terminam uma tarefa em 4 horas. Seis pessoas vão realizar a mesma tarefa, todas com o mesmo ritmo e dividindo o trabalho igualmente.','Em quanto tempo as seis pessoas terminarão a tarefa?','Compare 6 com 3. O número de pessoas dobrou; o que acontece com o tempo?','']
], [
['Três ingressos iguais custam R$ 15 no total. Você precisa comprar 7 ingressos, todos com o mesmo preço e sem desconto.','Quanto vai pagar pelos sete ingressos?','Descubra o preço de um ingresso dividindo 15 por 3. Depois use a quantidade desejada.',''],
['Quatro pessoas terminam um serviço em 6 horas. Oito pessoas, trabalhando juntas no mesmo ritmo, vão realizar o mesmo serviço.','Quantas horas as oito pessoas levarão para terminar?','O trabalho não mudou, mas agora há o dobro de pessoas.',''],
['Um táxi cobra R$ 5 só pela entrada no carro, mais R$ 2 por quilômetro rodado. Imagine uma viagem de 1 km e outra de 2 km.','Ao dobrar a distância, o preço total sempre dobra também?','Calcule cada viagem lembrando que os R$ 5 iniciais são cobrados uma única vez.','']
], [
['Uma planta de uma casa foi desenhada na escala 1:100. Isso quer dizer que 1 cm no papel representa 100 cm na casa real. Uma parede aparece com 2 cm no desenho.','Qual é o comprimento real dessa parede, em metros?','Converta os centímetros reais para metros: 100 cm correspondem a 1 m.',''],
['Uma turma tem 40 alunos. Metade deles, ou seja, 50%, participa de uma atividade de esportes.','Quantos alunos participam da atividade?','50% quer dizer uma de duas partes iguais.','alunos'],
['Duas amigas vão dividir R$ 40 na razão 1:3. Isso significa que a primeira recebe uma parte e a segunda recebe três partes, todas de mesmo valor.','Quanto cada amiga receberá, na ordem primeira e segunda?','Descubra quanto vale uma das quatro partes.','']
], [
['Imagine um mapa quadriculado. Comece no ponto (0, 0). Ande 3 unidades para a direita e depois 2 unidades para cima.','Qual par de coordenadas representa o lugar onde você chegou?','Escreva primeiro a posição horizontal (x) e depois a vertical (y).',''],
['No plano cartesiano, comece na origem (0, 0). Ande 2 unidades para a esquerda e depois 1 unidade para baixo.','Quais são as coordenadas do ponto onde você parou?','Esquerda e baixo são direções negativas a partir da origem.',''],
['Imagine uma reta numérica. Você está no número −2 e deve caminhar 4 unidades para a direita, uma de cada vez.','Em qual número você vai parar?','Conte quatro passos: o primeiro vai de −2 até −1.','']
], [
['Uma figura está desenhada em uma folha quadriculada. Ela é movida para a direita, sem girar, espelhar ou mudar de tamanho.','Qual é o nome dessa transformação geométrica?','Lembre do movimento de um adesivo que desliza pela mesa.',''],
['No plano cartesiano, um ponto está em (1, 1). Ele se desloca duas unidades para a direita, sem subir nem descer.','Quais são as novas coordenadas do ponto?','Apenas a posição horizontal x muda.',''],
['Um ponto começa em (3, 2) no plano cartesiano. Ele desce uma unidade, sem mudar sua posição horizontal.','Quais são as coordenadas após o deslocamento?','Descer significa diminuir o segundo número, y.','']
], [
['Você coloca uma figura na frente de um espelho. A imagem aparece invertida como no espelho, à mesma distância, mantendo a forma e o tamanho.','Qual transformação geométrica representa esse efeito?','Pense no nome que damos à imagem que aparece no espelho.',''],
['No plano cartesiano, um ponto está em (2, 1). Imagine que o eixo y, a linha vertical que passa pelo zero, funciona como um espelho.','Quais são as coordenadas da imagem do ponto após o espelhamento?','A imagem muda de lado, mas mantém a mesma altura.',''],
['Um ponto está em (3, 2). Agora o espelho é o eixo x, a linha horizontal que passa pelo zero.','Quais são as coordenadas da imagem refletida?','O ponto passa para baixo da linha, mantendo a posição horizontal.','']
], [
['Imagine uma roda que pode girar. Uma volta completa tem 360 graus. Você gira a roda somente até completar metade de uma volta.','Qual é o ângulo, em graus, dessa meia volta?','Divida a volta completa em duas partes iguais.',''],
['Um ponto está à direita do centro de um círculo. Ele gira 90° ao redor do centro no sentido contrário ao dos ponteiros de um relógio.','Em relação ao centro, onde ficará o ponto depois do giro?','Imagine um relógio: saia da posição das 3 horas e gire um quarto de volta no sentido anti-horário.',''],
['No plano cartesiano, o ponto (2, 1) dá meia volta (180°) ao redor da origem (0, 0).','Quais são as coordenadas do ponto depois da rotação?','Após meia volta, o ponto fica no lado oposto da origem, à mesma distância.','']
], [
['Um quadrado tem lados de 4 cm. Você fará uma cópia ampliada em que cada lado mede o dobro do original.','Quanto medirá cada lado do quadrado ampliado?','O dobro significa duas vezes o comprimento original.',''],
['Uma figura tem um lado de 10 cm. Você vai fazer uma cópia reduzida em que cada lado mede metade do original.','Quanto medirá esse lado na figura reduzida?','Divida o comprimento original por dois.',''],
['Você quer aumentar uma foto sem mudar a forma, mas deixando todos os comprimentos maiores.','Qual transformação geométrica permite fazer isso?','Girar ou espelhar não faz a foto ficar maior.','']
]];
const simuladoClaro=[
['Edna tem 3 camisetas diferentes e 4 calças diferentes. Cada conjunto deve ter exatamente uma camiseta e uma calça. Todas as peças podem ser combinadas.','Quantos conjuntos de roupa diferentes ela pode montar?','','conjuntos'],
['Na biblioteca, você pode levar apenas um item: um dos 5 livros disponíveis ou uma das 2 revistas disponíveis. Todos são diferentes.','Quantas opções de leitura você tem?','','opções'],
['Um cadeado usa uma senha de dois algarismos. Você pode usar 1, 2 ou 3, sem repetir. Senhas com os mesmos algarismos em ordem diferente são distintas.','Quantas senhas diferentes são possíveis?','','senhas'],
['Três cadernos custam R$ 15 juntos. Cada caderno custa o mesmo valor e não há desconto.','Quanto custam seis desses cadernos?','',''],
['Duas pessoas terminam um serviço em 10 horas. Quatro pessoas, com o mesmo ritmo de trabalho e dividindo a tarefa igualmente, vão fazer exatamente o mesmo serviço.','Quanto tempo as quatro pessoas levarão para terminar?','',''],
['Cinco copos de suco custam R$ 20 no total. Todos os copos têm o mesmo preço.','Quanto custam três copos de suco?','',''],
['Uma figura é deslocada para outro lugar em uma folha quadriculada. Ela não gira, não é espelhada e não muda de tamanho.','Qual transformação geométrica aconteceu?','',''],
['No plano cartesiano, o ponto (4, 2) é espelhado em relação ao eixo y, a linha vertical que passa pelo zero.','Quais são as coordenadas do ponto refletido?','',''],
['Uma roda dá um quarto de volta ao redor do centro. Uma volta inteira corresponde a 360°.','Quantos graus a roda girou?','',''],
['Uma figura tem um lado de 6 cm. Em uma cópia reduzida, todos os lados passam a ter metade do comprimento original.','Qual é o comprimento desse lado na cópia?','','']
];
function aplicarEnunciado(q,d){const [situacao,objetivo,ajuda,unidade]=d;q.situacao=situacao;q.objetivo=objetivo;q.ajuda=ajuda;q.p=situacao+' '+objetivo;if(unidade)q.a=q.a.map(v=>v+' '+unidade);}
aulas.forEach((a,n)=>a.qs.forEach((q,k)=>aplicarEnunciado(q,praticaClara[n][k])));teste.forEach((q,k)=>aplicarEnunciado(q,simuladoClaro[k]));
aulas[9].qs[2].a=['R$ 20 e R$ 20','R$ 15 e R$ 25','R$ 10 e R$ 30'];
aulas[5].qs[0].a=['Tempo de uma corrida','Cor favorita','Nome da pessoa'];
aulas[8].qs[2].a=['Não, o preço total não dobra sempre','Sim, o preço total sempre dobra','Sim, mas apenas à noite'];
aulas[0].qs[0].f='A primeira caixa tem 5 lápis e a segunda também tem 5. Juntando tudo, fazemos 5 + 5 = 10. Como são dois grupos iguais, também podemos escrever 2 × 5 = 10. Ao somar 2 + 5, você estaria misturando o número de caixas com a quantidade de lápis de uma caixa.';
aulas[0].qs[1].f='Distribua uma bala para cada uma das quatro amigas. A cada rodada, você usa 4 balas. Com 12 balas, consegue fazer 3 rodadas completas. Então 12 ÷ 4 = 3 balas para cada amiga.';
aulas[0].qs[2].f='Os quatro saquinhos têm 3 balas cada: 3 + 3 + 3 + 3 = 12. As duas balas soltas ainda não foram contadas. Some 12 + 2 = 14 balas.';
aulas[4].qs[2].f='A pizza tem 4 fatias no total e você comeu 2. A fração é 2/4, que representa a mesma metade que 1/2.';
aulas[8].qs[2].f='A viagem de 1 km custa 5 + 2 = R$ 7. A de 2 km custa 5 + 4 = R$ 9. O dobro de 7 seria 14, não 9. A cobrança fixa impede que o preço seja diretamente proporcional à distância.';
const perguntasGuiadas=[
['São 3 saquinhos com 4 balas em cada. Qual das contas abaixo representa a soma de todas as balas?','Imagine 5 saquinhos, cada um com 4 balas. Qual multiplicação ou outra operação permite descobrir o total de balas?','Você tem 12 balas para repartir igualmente entre 3 amigas. Quantas balas cada amiga recebe?'],
['Escolha somente a camiseta roxa. Troque a calça e registre cada combinação. Quantos conjuntos diferentes consegue montar com essa camiseta?','Agora considere as duas camisetas e as três calças. Cada conjunto usa uma camiseta e uma calça. Quantos conjuntos diferentes existem no total?','Imagine 4 camisetas diferentes e 3 calças diferentes. Qual conta descobre o total de conjuntos com uma peça de cada tipo?'],
['Você já escolheu um dos sabores de sorvete. A sorveteria oferece duas coberturas diferentes. Quantas opções de cobertura você tem para esse sabor?','Com 3 sabores e 2 coberturas, escolhendo um de cada, quantos pedidos diferentes você pode montar?','Se você pode escolher somente um item, entre 3 sabores ou 2 coberturas diferentes, quantas opções existem ao todo?'],
['A senha tem duas posições e você pode usar 1, 2 ou 3. Se a primeira posição já tem o número 1 e repetir é permitido, quantos números podem ocupar a segunda posição?','Uma senha tem duas posições. Você pode usar 1, 2 ou 3 sem repetir, e a ordem importa. Quantas senhas diferentes existem?','Edna, Ana e Bia precisam formar duplas. Ana e Bia é a mesma dupla que Bia e Ana. Quantas duplas diferentes existem?'],
['A pizza inteira foi dividida em 8 fatias iguais. Se você separar metade da pizza, quantas fatias terá separado?','Você comeu metade de uma pizza. Se outra pizza do mesmo tamanho estiver dividida em 4 fatias iguais, qual fração representa essa mesma metade?','Você tem 20 chocolates e quer separar três quartos (3/4) deles. Quantos chocolates precisa separar?'],
['Razão é uma comparação entre duas quantidades. Qual par de informações abaixo permite comparar as quantidades de dois ingredientes?','Uma receita usa 2 copos de leite e 3 de farinha. Para fazer dois bolos iguais, quantos copos de leite e de farinha, nessa ordem, você precisa?','Para um bolo, a razão entre leite e farinha é 2/3. Qual razão entre os ingredientes corresponde a três bolos iguais?'],
['Um caderno custa R$ 6. Se comprar dois cadernos iguais, quanto pagará ao todo?','Três cadernos iguais custam R$ 18 juntos. Qual operação permite descobrir o preço de um só caderno?','Cada caderno custa R$ 6. Se você comprar cinco, qual será o preço total?'],
['O muro tem 12 partes iguais. Cada pessoa pinta uma parte por hora. Se duas pessoas trabalharem juntas, em quantas horas terminarão todo o muro?','Agora quatro pessoas trabalham juntas, cada uma pintando uma parte por hora. Quantas horas levarão para terminar as 12 partes do muro?','Se três pessoas pintam uma parte por hora cada uma, quantas horas levarão juntas para pintar as 12 partes do muro?'],
['Quatro lápis custam R$ 12. Queremos descobrir quanto custam seis lápis iguais. Qual informação ainda não sabemos?','Quatro lápis iguais custam R$ 12. Mantendo o mesmo preço por lápis, quanto custam seis lápis?','Quatro pessoas fazem um serviço em seis horas. Oito pessoas, com o mesmo ritmo, farão o mesmo serviço. O número x representa o tempo das oito pessoas. Quanto vale x, em horas?'],
['Na escala 1:100, cada centímetro no papel representa 100 cm reais. Uma parede tem 3 cm no desenho. Qual é o comprimento real em centímetros?','Uma turma tem 40 alunos. Se 25% deles participam de uma atividade, quantos alunos participam?','Divida 40 chocolates entre duas pessoas na razão 1:3. A primeira recebe uma parte e a segunda três. Quantos chocolates cada uma recebe, nessa ordem?'],
['Partindo do zero no eixo horizontal, ande duas unidades para a esquerda. Qual número representa a sua posição?','Comece na origem (0, 0). Ande duas unidades para a esquerda e três para cima. Qual par de coordenadas (x, y) representa sua chegada?','Vértices são os cantinhos de uma figura. Quantos cantinhos (vértices) tem um quadrado?'],
['Use as setas para deslizar o triângulo. Compare a figura verde com a roxa. O que acontece com o tamanho da figura durante esse movimento?','Um ponto começa em (1, 2). Ele anda três unidades para a direita e uma para baixo. Qual é a nova coordenada (x, y)?','A translação é um deslocamento sem giro nem deformação. Qual das situações abaixo representa esse movimento?'],
['Imagine o eixo vertical como um espelho. Um ponto está três unidades à direita dele. Em que posição horizontal sua imagem aparece?','O ponto (3, 2) é espelhado no eixo y, a linha vertical. Quais são as coordenadas da imagem refletida?','O ponto (3, 2) agora é espelhado no eixo x, a linha horizontal. Quais são as coordenadas da imagem refletida?'],
['Gire uma roda até ela voltar à posição inicial, completando exatamente uma volta. Quantos graus esse giro representa?','Cada quarto de volta tem 90°. Se você girar dois quartos de volta na mesma direção, quantos graus terá girado?','No plano cartesiano, o ponto (2, 1) gira 90° no sentido contrário aos ponteiros do relógio, ao redor da origem (0, 0). Quais são as novas coordenadas?'],
['Um quadrado tem lados de 3 cm. Você amplia a figura de modo que cada lado fique duas vezes maior. Qual será a medida de cada lado?','Uma figura tem um lado de 8 cm. Você reduz a figura para que cada comprimento fique igual à metade do original. Quanto medirá esse lado?','Entre as transformações abaixo, qual aumenta o tamanho da figura sem deformar sua forma?']
];
descobertas.forEach((a,n)=>a.forEach((p,k)=>p.pergunta=perguntasGuiadas[n][k]));
descobertas[1][0].p+=' Clique em Roxa, escolha uma calça e toque em Registrar este look. Depois escolha outra calça e registre novamente. Faça isso com as três calças.';
descobertas[1][1].p+=' Clique em Verde, escolha cada uma das três calças e aperte Registrar este look após cada escolha.';
descobertas[0][0].p='Edna, vamos imaginar três saquinhos de balas. Cada saquinho tem a mesma quantidade: quatro balas. No painel abaixo, escolha 3 em Saquinhos e 4 em Balas em cada saquinho. Você verá três grupos de bolinhas. Cada bolinha representa uma bala. Conte as bolinhas do primeiro grupo. Agora conte as do segundo e do terceiro. Quando juntamos grupos iguais, podemos somar a mesma quantidade várias vezes.';
