// Contenu pédagogique : vocabulaire HSK 1-2 (+ compléments A2), grammaire, dialogues.
// Format des mots : hanzi|pinyin|français
window.UNITS = [
{ id:1, t:"Bonjour !", s:"Saluer, remercier, s'excuser", w:`
你|nǐ|tu, toi
我|wǒ|je, moi
他|tā|il, lui
她|tā|elle
我们|wǒmen|nous
你好|nǐ hǎo|bonjour
您|nín|vous (poli)
再见|zàijiàn|au revoir
谢谢|xièxie|merci
不客气|bú kèqi|de rien
对不起|duìbuqǐ|pardon, désolé
没关系|méi guānxi|ce n'est pas grave
是|shì|être (c'est)
不|bù|ne… pas (négation)
吗|ma|particule de question (oui/non)
好|hǎo|bien, bon
很|hěn|très
请|qǐng|s'il vous plaît, inviter
欢迎|huānyíng|bienvenue, accueillir`,
 g:["shi","ma","hen"], d:1 },
{ id:2, t:"Se présenter", s:"Nom, nationalité, métier", w:`
叫|jiào|s'appeler, appeler
什么|shénme|quoi, quel
名字|míngzi|nom, prénom
姓|xìng|nom de famille ; s'appeler (nom)
人|rén|personne, gens
中国|Zhōngguó|Chine
法国|Fǎguó|France
哪|nǎ|quel, lequel
谁|shéi|qui
呢|ne|et… ? (particule)
认识|rènshi|connaître (qqn)
高兴|gāoxìng|content, ravi
朋友|péngyou|ami
老师|lǎoshī|professeur
学生|xuésheng|élève, étudiant
同学|tóngxué|camarade de classe
医生|yīshēng|médecin
先生|xiānsheng|monsieur, mari
小姐|xiǎojiě|mademoiselle
也|yě|aussi
都|dōu|tous, tout`,
 g:["qwords","ne","ye"], d:2 },
{ id:3, t:"Les nombres", s:"Compter, l'âge, combien", w:`
一|yī|un
二|èr|deux
三|sān|trois
四|sì|quatre
五|wǔ|cinq
六|liù|six
七|qī|sept
八|bā|huit
九|jiǔ|neuf
十|shí|dix
百|bǎi|cent
千|qiān|mille
零|líng|zéro
两|liǎng|deux (devant un classificateur)
几|jǐ|combien (petit nombre)
多少|duōshao|combien
岁|suì|an (âge)
个|gè|classificateur général
第一|dì yī|premier`,
 g:["numbers","ge","jiduo"], d:3 },
{ id:4, t:"La famille", s:"Parler de ses proches", w:`
爸爸|bàba|papa
妈妈|māma|maman
儿子|érzi|fils
女儿|nǚ'ér|fille
哥哥|gēge|grand frère
姐姐|jiějie|grande sœur
弟弟|dìdi|petit frère
妹妹|mèimei|petite sœur
丈夫|zhàngfu|mari
妻子|qīzi|épouse
孩子|háizi|enfant
家|jiā|famille, maison
有|yǒu|avoir, il y a
没有|méiyǒu|ne pas avoir
和|hé|et, avec
的|de|particule de possession
爱|ài|aimer
狗|gǒu|chien
猫|māo|chat
口|kǒu|bouche ; classif. (membres de la famille)
它|tā|il, elle (objet, animal)`,
 g:["you","de"], d:4 },
{ id:5, t:"Dates et heures", s:"Jours, mois, heure", w:`
今天|jīntiān|aujourd'hui
明天|míngtiān|demain
昨天|zuótiān|hier
年|nián|année
月|yuè|mois, lune
日|rì|jour (écrit)
号|hào|jour du mois ; numéro
星期|xīngqī|semaine
点|diǎn|heure (o'clock)
分钟|fēnzhōng|minute
现在|xiànzài|maintenant
上午|shàngwǔ|matin
中午|zhōngwǔ|midi
下午|xiàwǔ|après-midi
早上|zǎoshang|tôt le matin
晚上|wǎnshang|soir
时候|shíhou|moment
时间|shíjiān|temps
小时|xiǎoshí|heure (durée)
生日|shēngrì|anniversaire
去年|qùnián|l'année dernière`,
 g:["date","timepos"], d:5 },
{ id:6, t:"Manger et boire", s:"Au restaurant", w:`
吃|chī|manger
喝|hē|boire
菜|cài|plat, légume
米饭|mǐfàn|riz cuit
面条|miàntiáo|nouilles
茶|chá|thé
水|shuǐ|eau
咖啡|kāfēi|café
牛奶|niúnǎi|lait
鸡蛋|jīdàn|œuf
羊肉|yángròu|mouton
鱼|yú|poisson
苹果|píngguǒ|pomme
水果|shuǐguǒ|fruit
西瓜|xīguā|pastèque
好吃|hǎochī|bon (à manger)
杯子|bēizi|verre, tasse
饭店|fàndiàn|restaurant, hôtel
想|xiǎng|vouloir, penser
要|yào|vouloir, falloir
饿|è|avoir faim
菜单|càidān|menu
服务员|fúwùyuán|serveur
一下|yíxià|un instant (après un verbe)`,
 g:["xiangyao","yixia"], d:6 },
{ id:7, t:"Faire des courses", s:"Prix, couleurs, marchander", w:`
买|mǎi|acheter
卖|mài|vendre
钱|qián|argent
块|kuài|yuan (oral)
东西|dōngxi|chose, truc
商店|shāngdiàn|magasin
贵|guì|cher
便宜|piányi|bon marché
多|duō|beaucoup, nombreux
少|shǎo|peu
些|xiē|quelques
件|jiàn|classificateur (vêtements, affaires)
衣服|yīfu|vêtement
颜色|yánsè|couleur
白|bái|blanc
黑|hēi|noir
红|hóng|rouge
本|běn|classificateur (livres)
一点儿|yìdiǎnr|un peu
太|tài|trop
超市|chāoshì|supermarché`,
 g:["mw","tai"], d:7 },
{ id:8, t:"Où est-ce ?", s:"Se situer dans l'espace", w:`
在|zài|être à, se trouver
这|zhè|ce, ceci
那|nà|cela, ce…là
哪儿|nǎr|où
这儿|zhèr|ici
那儿|nàr|là-bas
里|lǐ|dans, à l'intérieur
上|shàng|sur, monter
下|xià|sous, descendre
前面|qiánmiàn|devant
后面|hòumiàn|derrière
左边|zuǒbian|à gauche
右边|yòubian|à droite
旁边|pángbiān|à côté
外|wài|dehors, extérieur
桌子|zhuōzi|table
椅子|yǐzi|chaise
学校|xuéxiào|école
医院|yīyuàn|hôpital
洗手间|xǐshǒujiān|toilettes
住|zhù|habiter, loger`,
 g:["zai","zhena"], d:8 },
{ id:9, t:"Se déplacer", s:"Transports et directions", w:`
去|qù|aller
来|lái|venir
回|huí|revenir, rentrer
坐|zuò|s'asseoir ; prendre (transport)
出租车|chūzūchē|taxi
飞机|fēijī|avion
公共汽车|gōnggòng qìchē|bus
地铁|dìtiě|métro
火车站|huǒchēzhàn|gare
机场|jīchǎng|aéroport
走|zǒu|marcher, partir
路|lù|route, chemin
远|yuǎn|loin
近|jìn|près
离|lí|être éloigné de
从|cóng|depuis, de
到|dào|arriver, jusqu'à
往|wǎng|vers
票|piào|billet, ticket
开|kāi|ouvrir ; conduire
宾馆|bīnguǎn|hôtel
出|chū|sortir`,
 g:["congdao","li"], d:9 },
{ id:10, t:"Loisirs", s:"Goûts et invitations", w:`
喜欢|xǐhuan|aimer (bien)
看|kàn|regarder, lire
听|tīng|écouter
电影|diànyǐng|film
电视|diànshì|télévision
唱歌|chàng gē|chanter
跳舞|tiào wǔ|danser
游泳|yóuyǒng|nager
跑步|pǎobù|courir (jogging)
运动|yùndòng|sport
打篮球|dǎ lánqiú|jouer au basket
踢足球|tī zúqiú|jouer au foot
玩|wán|s'amuser, jouer
旅游|lǚyóu|voyager (tourisme)
书|shū|livre
读|dú|lire (à voix haute), étudier
一起|yìqǐ|ensemble
吧|ba|particule de suggestion
周末|zhōumò|week-end
做|zuò|faire`,
 g:["ba","yiqi"], d:10 },
{ id:11, t:"Savoir et pouvoir", s:"Langues, études, capacités", w:`
会|huì|savoir (faire), pouvoir
能|néng|pouvoir (capacité)
可以|kěyǐ|pouvoir (permission)
说|shuō|parler, dire
汉语|Hànyǔ|chinois (langue)
写|xiě|écrire
字|zì|caractère
学习|xuéxí|étudier
懂|dǒng|comprendre
知道|zhīdào|savoir
意思|yìsi|sens, signification
问|wèn|demander
回答|huídá|répondre
问题|wèntí|question, problème
题|tí|exercice, sujet
考试|kǎoshì|examen
课|kè|cours, leçon
教室|jiàoshì|salle de classe
开始|kāishǐ|commencer
准备|zhǔnbèi|préparer
铅笔|qiānbǐ|crayon`,
 g:["modal"], d:11 },
{ id:12, t:"Météo et comparaisons", s:"Le temps qu'il fait", w:`
天气|tiānqì|temps (météo)
冷|lěng|froid
热|rè|chaud
下雨|xià yǔ|pleuvoir
雪|xuě|neige
晴|qíng|ensoleillé
阴|yīn|nuageux
怎么样|zěnmeyàng|comment (est-ce) ?
非常|fēicháng|extrêmement
真|zhēn|vraiment
最|zuì|le plus
比|bǐ|que (comparaison)
觉得|juéde|trouver, penser
长|cháng|long
高|gāo|grand, haut
大|dà|grand
小|xiǎo|petit
快|kuài|rapide
慢|màn|lent
新|xīn|nouveau`,
 g:["bi","zui"], d:12 },
{ id:13, t:"Une journée", s:"Routine quotidienne", w:`
起床|qǐ chuáng|se lever
睡觉|shuì jiào|dormir
洗|xǐ|laver
上班|shàng bān|aller au travail
工作|gōngzuò|travail, travailler
公司|gōngsī|entreprise
休息|xiūxi|se reposer
忙|máng|occupé
累|lèi|fatigué
每|měi|chaque
已经|yǐjīng|déjà
就|jiù|alors, dès
再|zài|de nouveau
还|hái|encore, aussi
等|děng|attendre
找|zhǎo|chercher
了|le|particule (action accomplie, changement)
回家|huí jiā|rentrer à la maison
早|zǎo|tôt`,
 g:["le","yijing"], d:13 },
{ id:14, t:"Santé", s:"Chez le médecin", w:`
身体|shēntǐ|corps, santé
眼睛|yǎnjing|œil
生病|shēng bìng|tomber malade
药|yào|médicament
别|bié|ne… pas (impératif)
舒服|shūfu|confortable, bien
疼|téng|avoir mal
头|tóu|tête
应该|yīnggāi|devoir (il faut)
感冒|gǎnmào|rhume
发烧|fā shāo|avoir de la fièvre
喂|wéi|allô
打电话|dǎ diànhuà|téléphoner
手机|shǒujī|téléphone portable
电脑|diànnǎo|ordinateur
手表|shǒubiǎo|montre`,
 g:["bie","yinggai"], d:14 },
{ id:15, t:"Rendre service", s:"Donner, aider, présenter", w:`
给|gěi|donner ; pour
送|sòng|offrir, raccompagner
帮助|bāngzhù|aider
介绍|jièshào|présenter
告诉|gàosu|dire à, informer
让|ràng|laisser, faire faire
进|jìn|entrer
门|mén|porte
房间|fángjiān|chambre, pièce
报纸|bàozhǐ|journal
大家|dàjiā|tout le monde
对|duì|correct ; envers
错|cuò|faux, erreur
帮|bāng|aider
次|cì|fois`,
 g:["gei","rang"], d:15 },
{ id:16, t:"Raconter", s:"Expériences passées", w:`
过|guo|particule (expérience)
完|wán|finir
笑|xiào|rire, sourire
说话|shuō huà|parler
事情|shìqing|affaire, chose
希望|xīwàng|espérer
可能|kěnéng|possible, peut-être
旅行|lǚxíng|voyager
照片|zhàopiàn|photo
有名|yǒumíng|célèbre
长城|Chángchéng|la Grande Muraille
上海|Shànghǎi|Shanghai
北京|Běijīng|Pékin
听说|tīngshuō|entendre dire`,
 g:["guo","wan"], d:16 },
{ id:17, t:"Pourquoi ?", s:"Causes et oppositions", w:`
为什么|wèi shénme|pourquoi
因为|yīnwèi|parce que
所以|suǒyǐ|donc
虽然|suīrán|bien que
但是|dànshì|mais
可是|kěshì|mais
还是|háishi|ou (question) ; quand même
或者|huòzhě|ou (affirmation)
怎么|zěnme|comment
怎么办|zěnme bàn|que faire ?
如果|rúguǒ|si
比较|bǐjiào|assez, relativement`,
 g:["yinwei","haishi","ruguo"], d:17 },
{ id:18, t:"En ce moment", s:"Actions en cours", w:`
正在|zhèngzài|en train de
着|zhe|particule (état continu)
穿|chuān|porter (vêtement)
看见|kànjiàn|voir
跑|pǎo|courir
门口|ménkǒu|entrée, devant la porte
帽子|màozi|chapeau
睡|shuì|dormir
躺|tǎng|être allongé`,
 g:["zhengzai","zhe"], d:18 },
{ id:19, t:"Bien ou mal fait", s:"Exprimer le degré", w:`
得|de|particule (complément de degré)
漂亮|piàoliang|beau, joli
快乐|kuàilè|joyeux, heureux
男|nán|homme, masculin
女|nǚ|femme, féminin
唱|chàng|chanter
好看|hǎokàn|beau (à voir)
好听|hǎotīng|agréable à entendre
难|nán|difficile
容易|róngyì|facile
认真|rènzhēn|sérieux, consciencieux
有意思|yǒu yìsi|intéressant`,
 g:["de2","nanrong"], d:19 },
{ id:20, t:"Voyage en Chine", s:"Tout réutiliser (bilan A2)", w:`
护照|hùzhào|passeport
银行|yínháng|banque
换|huàn|changer
钱包|qiánbāo|portefeuille
地图|dìtú|carte (plan)
打算|dǎsuàn|avoir l'intention de
需要|xūyào|avoir besoin
帮忙|bāng máng|rendre service
迟到|chídào|être en retard
习惯|xíguàn|habitude, s'habituer
中文|Zhōngwén|chinois (langue)
外国人|wàiguórén|étranger
饭|fàn|repas, riz
米|mǐ|riz ; mètre
就要…了|jiù yào…le|être sur le point de`,
 g:["shide","yaole"], d:20 }
];

// Points de grammaire. Les exemples chinois sont segmentés par des espaces (pour l'exercice « remettre dans l'ordre »).
window.GRAMMAR = {
shi:{t:"La phrase avec 是 shì",p:"A + 是 + B",x:"是 relie deux noms : « A est B ». On ne l'utilise PAS devant un adjectif. Négation : 不是.",e:[["我 是 学生","Wǒ shì xuésheng.","Je suis étudiant."],["他 不 是 老师","Tā bú shì lǎoshī.","Il n'est pas professeur."],["她 是 我 朋友","Tā shì wǒ péngyou.","C'est mon amie."]]},
ma:{t:"Questions avec 吗 ma",p:"Phrase affirmative + 吗 ?",x:"Ajoute 吗 à la fin d'une phrase pour en faire une question fermée (oui/non). L'ordre des mots ne change pas. On répond en reprenant le verbe : 是 / 不是.",e:[["你 是 老师 吗","Nǐ shì lǎoshī ma?","Es-tu professeur ?"],["你 好 吗","Nǐ hǎo ma?","Comment vas-tu ?"],["他 是 中国 人 吗","Tā shì Zhōngguó rén ma?","Est-il chinois ?"]]},
hen:{t:"Adjectifs avec 很 hěn",p:"Sujet + 很 + adjectif",x:"Un adjectif s'utilise directement comme verbe, sans 是. On ajoute presque toujours 很, qui a ici un sens faible (pas vraiment « très »). Négation : 不 + adjectif.",e:[["我 很 好","Wǒ hěn hǎo.","Je vais bien."],["她 很 高兴","Tā hěn gāoxìng.","Elle est contente."],["我 不 高兴","Wǒ bù gāoxìng.","Je ne suis pas content."]]},
qwords:{t:"Les mots interrogatifs",p:"什么 / 谁 / 哪 / 哪儿 à la place de la réponse",x:"En chinois, le mot interrogatif se place exactement là où serait la réponse. Pas d'inversion, pas de 吗 !",e:[["你 叫 什么 名字","Nǐ jiào shénme míngzi?","Comment t'appelles-tu ?"],["他 是 谁","Tā shì shéi?","Qui est-ce ?"],["你 是 哪 国 人","Nǐ shì nǎ guó rén?","De quel pays es-tu ?"]]},
ne:{t:"« Et toi ? » avec 呢 ne",p:"Nom + 呢 ?",x:"呢 après un nom renvoie la question précédente : « Et toi ? ». Très utile en conversation.",e:[["我 很 好 ， 你 呢","Wǒ hěn hǎo, nǐ ne?","Je vais bien, et toi ?"],["我 是 法国 人 ， 你 呢","Wǒ shì Fǎguó rén, nǐ ne?","Je suis français, et toi ?"]]},
ye:{t:"也 yě et 都 dōu",p:"Sujet + 也/都 + verbe",x:"也 (aussi) et 都 (tous) sont des adverbes : ils se placent TOUJOURS avant le verbe, jamais en fin de phrase. Avec les deux : 也都.",e:[["我 也 是 学生","Wǒ yě shì xuésheng.","Je suis aussi étudiant."],["我们 都 是 法国 人","Wǒmen dōu shì Fǎguó rén.","Nous sommes tous français."]]},
numbers:{t:"Compter jusqu'à 9999",p:"chiffre + 十/百/千 + chiffre",x:"Le système est parfaitement logique : 11 = 十一 (dix-un), 20 = 二十 (deux-dix), 35 = 三十五, 108 = 一百零八 (零 marque le zéro au milieu), 2000 = 两千. Âge : 我二十五岁 (pas de verbe).",e:[["我 二十五 岁","Wǒ èrshíwǔ suì.","J'ai 25 ans."],["这 是 一百 块","Zhè shì yìbǎi kuài.","Ça fait 100 yuans."]]},
ge:{t:"Les classificateurs (个)",p:"nombre/这/那 + classificateur + nom",x:"Entre un nombre et un nom, il faut un classificateur. 个 est le plus courant. Attention : « deux » se dit 两 devant un classificateur (两个人), pas 二.",e:[["我 有 两 个 孩子","Wǒ yǒu liǎng ge háizi.","J'ai deux enfants."],["这 个 人 是 我 老师","Zhè ge rén shì wǒ lǎoshī.","Cette personne est mon professeur."]]},
jiduo:{t:"几 jǐ ou 多少 duōshao ?",p:"几 + classificateur / 多少 (+ nom)",x:"几 pour une petite quantité attendue (< 10) avec classificateur. 多少 pour une quantité quelconque, classificateur facultatif. Le prix : 多少钱 ?",e:[["你 有 几 个 孩子","Nǐ yǒu jǐ ge háizi?","Combien d'enfants as-tu ?"],["这 个 多少 钱","Zhè ge duōshao qián?","Combien coûte ceci ?"],["你 几 岁","Nǐ jǐ suì?","Quel âge as-tu ? (enfant)"]]},
you:{t:"Avoir : 有 yǒu / 没有 méiyǒu",p:"Sujet + 有 + objet",x:"有 = avoir ou « il y a ». Sa négation est TOUJOURS 没有 (jamais 不有).",e:[["我 有 一 个 哥哥","Wǒ yǒu yí ge gēge.","J'ai un grand frère."],["我 没有 狗","Wǒ méiyǒu gǒu.","Je n'ai pas de chien."],["你 家 有 几 口 人","Nǐ jiā yǒu jǐ kǒu rén?","Combien êtes-vous dans ta famille ?"]]},
de:{t:"La possession avec 的 de",p:"Possesseur + 的 + objet",x:"的 fonctionne comme le « 's » anglais : 我的书 = mon livre. Pour la famille proche et les relations, on omet souvent 的 : 我妈妈, 我朋友.",e:[["这 是 我 的 书","Zhè shì wǒ de shū.","C'est mon livre."],["那 是 老师 的 猫","Nà shì lǎoshī de māo.","C'est le chat du professeur."],["我 妈妈 是 医生","Wǒ māma shì yīshēng.","Ma mère est médecin."]]},
date:{t:"Dire la date et l'heure",p:"年 → 月 → 号 → 星期 → heure",x:"Toujours du plus grand au plus petit : 2026年12月9号星期三. Les jours : 星期一 (lundi) … 星期六 (samedi), 星期天 (dimanche). L'heure : 三点 (3 h), 三点半 (3 h 30), 差五分 (moins cinq).",e:[["今天 十二月 九 号","Jīntiān shí'èr yuè jiǔ hào.","Aujourd'hui, c'est le 9 décembre."],["现在 几 点","Xiànzài jǐ diǎn?","Quelle heure est-il ?"],["明天 是 星期六","Míngtiān shì xīngqīliù.","Demain, c'est samedi."]]},
timepos:{t:"Où placer le temps ?",p:"Sujet + QUAND + (OÙ) + verbe",x:"Le moment se place avant le verbe, soit au tout début, soit juste après le sujet. Jamais en fin de phrase comme en français.",e:[["我 明天 去 北京","Wǒ míngtiān qù Běijīng.","Je vais à Pékin demain."],["他 晚上 八 点 回 家","Tā wǎnshang bā diǎn huí jiā.","Il rentre à 20 h."]]},
xiangyao:{t:"Vouloir : 想 xiǎng / 要 yào",p:"Sujet + 想/要 + verbe/nom",x:"想 = avoir envie de (plus doux). 要 = vouloir, commander (plus direct, utilisé au restaurant). Négation de « ne pas vouloir » : 不想 (de préférence à 不要, qui signifie « ne… pas ! »).",e:[["我 想 喝 茶","Wǒ xiǎng hē chá.","J'aimerais boire du thé."],["我 要 一 个 米饭","Wǒ yào yí ge mǐfàn.","Je voudrais un riz."],["我 不 想 吃","Wǒ bù xiǎng chī.","Je n'ai pas envie de manger."]]},
yixia:{t:"Adoucir avec 一下 yíxià",p:"Verbe + 一下",x:"一下 après un verbe signifie « un petit peu, rapidement ». Ça rend une demande plus polie. On peut aussi redoubler le verbe : 看看, 试试.",e:[["请 等 一下","Qǐng děng yíxià.","Attendez un instant, s'il vous plaît."],["我 看 一下 菜单","Wǒ kàn yíxià càidān.","Je jette un œil au menu."]]},
mw:{t:"Classificateurs courants",p:"本 书 / 件 衣服 / 杯 茶 / 块 钱",x:"本 : livres. 件 : vêtements, affaires. 杯 : verres, tasses. 张 : objets plats (billets, tables). 口 : membres de la famille. Au doute, 个 est souvent accepté à l'oral.",e:[["我 买 了 两 本 书","Wǒ mǎi le liǎng běn shū.","J'ai acheté deux livres."],["这 件 衣服 很 漂亮","Zhè jiàn yīfu hěn piàoliang.","Ce vêtement est très joli."],["我 要 一 杯 咖啡","Wǒ yào yì bēi kāfēi.","Je voudrais un café."]]},
tai:{t:"Trop ! 太…了 tài…le",p:"太 + adjectif + 了",x:"太…了 exprime l'excès ou l'exclamation : 太贵了 ! (C'est trop cher !), 太好了 ! (Génial !). Négation adoucie : 不太 + adj = pas très.",e:[["太 贵 了","Tài guì le!","C'est trop cher !"],["太 好 了","Tài hǎo le!","Génial !"],["这 个 不 太 好吃","Zhè ge bú tài hǎochī.","Ce n'est pas très bon."]]},
zai:{t:"Se trouver : 在 zài",p:"Chose + 在 + lieu (+ 里/上/下…)",x:"在 indique la localisation. Pour préciser, on ajoute un mot de position après le lieu : 桌子上 (sur la table), 家里 (à la maison). Question : …在哪儿 ?",e:[["洗手间 在 哪儿","Xǐshǒujiān zài nǎr?","Où sont les toilettes ?"],["我 的 书 在 桌子 上","Wǒ de shū zài zhuōzi shang.","Mon livre est sur la table."],["我 在 家 学习 汉语","Wǒ zài jiā xuéxí Hànyǔ.","J'étudie le chinois à la maison."]]},
zhena:{t:"这 zhè / 那 nà / 哪 nǎ",p:"这/那/哪 + classificateur + nom",x:"这 = ce…ci (proche), 那 = ce…là (loin), 哪 = lequel. Lieux : 这儿 (ici), 那儿 (là-bas), 哪儿 (où). Attention aux tons : nà (cela) vs nǎ (quel).",e:[["这 是 什么","Zhè shì shénme?","Qu'est-ce que c'est ?"],["你 要 哪 个","Nǐ yào nǎ ge?","Lequel veux-tu ?"],["那 个 商店 很 大","Nà ge shāngdiàn hěn dà.","Ce magasin-là est grand."]]},
congdao:{t:"De… à… : 从…到",p:"从 + A + 到 + B (+ verbe)",x:"从 marque le point de départ, 到 l'arrivée (dans l'espace ou le temps). Le moyen de transport : 坐 + véhicule + 去 : 坐飞机去 (aller en avion).",e:[["我 从 法国 来","Wǒ cóng Fǎguó lái.","Je viens de France."],["从 这儿 到 机场 多 远","Cóng zhèr dào jīchǎng duō yuǎn?","C'est à quelle distance d'ici à l'aéroport ?"],["我们 坐 地铁 去 吧","Wǒmen zuò dìtiě qù ba.","Allons-y en métro."]]},
li:{t:"La distance : 离 lí",p:"A + 离 + B + 远/近",x:"离 indique la distance entre deux points : « A est loin/près de B ».",e:[["我 家 离 学校 很 近","Wǒ jiā lí xuéxiào hěn jìn.","Ma maison est près de l'école."],["机场 离 这儿 远 吗","Jīchǎng lí zhèr yuǎn ma?","L'aéroport est loin d'ici ?"]]},
ba:{t:"Proposer avec 吧 ba",p:"Phrase + 吧",x:"吧 en fin de phrase transforme une affirmation en suggestion (« allons… », « …, d'accord ? ») ou demande une confirmation (« …, n'est-ce pas ? »).",e:[["我们 去 看 电影 吧","Wǒmen qù kàn diànyǐng ba.","Allons voir un film."],["你 是 法国 人 吧","Nǐ shì Fǎguó rén ba?","Tu es français, n'est-ce pas ?"]]},
yiqi:{t:"Ensemble : 一起 yìqǐ",p:"Sujet + (和 + qqn) + 一起 + verbe",x:"一起 se place avant le verbe. Avec 和 : 我和朋友一起去 (je vais avec un ami).",e:[["我 和 朋友 一起 打 篮球","Wǒ hé péngyou yìqǐ dǎ lánqiú.","Je joue au basket avec un ami."],["周末 我们 一起 去 游泳 吧","Zhōumò wǒmen yìqǐ qù yóuyǒng ba.","Ce week-end, allons nager ensemble."]]},
modal:{t:"会 huì / 能 néng / 可以 kěyǐ",p:"Sujet + 会/能/可以 + verbe",x:"会 = savoir faire après apprentissage (会说汉语). 能 = être capable, en avoir la possibilité (今天我不能去). 可以 = avoir la permission (我可以进来吗 ?). 会 peut aussi exprimer le futur probable.",e:[["我 会 说 一点儿 汉语","Wǒ huì shuō yìdiǎnr Hànyǔ.","Je parle un peu chinois."],["我 可以 坐 这儿 吗","Wǒ kěyǐ zuò zhèr ma?","Je peux m'asseoir ici ?"],["明天 我 不 能 来","Míngtiān wǒ bù néng lái.","Demain je ne pourrai pas venir."]]},
bi:{t:"Comparer avec 比 bǐ",p:"A + 比 + B + adjectif (+ écart)",x:"A 比 B 高 = A est plus grand que B. Jamais de 很 dans cette structure ! On peut préciser l'écart après l'adjectif : 一点儿 (un peu), 多了 (beaucoup). Négation : A 没有 B 高.",e:[["今天 比 昨天 冷","Jīntiān bǐ zuótiān lěng.","Aujourd'hui il fait plus froid qu'hier."],["哥哥 比 我 高 一点儿","Gēge bǐ wǒ gāo yìdiǎnr.","Mon frère est un peu plus grand que moi."],["北京 没有 上海 热","Běijīng méiyǒu Shànghǎi rè.","Pékin n'est pas aussi chaud que Shanghai."]]},
zui:{t:"Le superlatif 最 zuì",p:"最 + adjectif/verbe",x:"最 = le plus. 我最喜欢… = ce que je préfère, c'est…",e:[["我 最 喜欢 喝 茶","Wǒ zuì xǐhuan hē chá.","Ce que je préfère, c'est boire du thé."],["这 是 最 好 的 饭店","Zhè shì zuì hǎo de fàndiàn.","C'est le meilleur restaurant."]]},
le:{t:"La particule 了 le",p:"Verbe + 了 (action accomplie) / Phrase + 了 (changement)",x:"了 après le verbe : l'action est réalisée (我吃了饭). En fin de phrase : nouvelle situation (下雨了 ! Il s'est mis à pleuvoir). Négation du passé : 没 + verbe, SANS 了 (我没吃).",e:[["我 吃 了 两 个 苹果","Wǒ chī le liǎng ge píngguǒ.","J'ai mangé deux pommes."],["下 雨 了","Xià yǔ le!","Il pleut (il s'est mis à pleuvoir) !"],["他 没 来","Tā méi lái.","Il n'est pas venu."]]},
yijing:{t:"Déjà : 已经…了",p:"已经 + verbe/adj + 了",x:"已经 (déjà) s'accompagne presque toujours de 了 en fin de phrase.",e:[["我 已经 起 床 了","Wǒ yǐjīng qǐ chuáng le.","Je suis déjà levé."],["他 已经 回 家 了","Tā yǐjīng huí jiā le.","Il est déjà rentré."]]},
bie:{t:"Interdire : 别 bié / 不要",p:"别 / 不要 + verbe",x:"别 et 不要 = « ne… pas ! » (impératif négatif). 别 est plus courant à l'oral. Positif : 多 + verbe = « … davantage » (多喝水 : bois beaucoup d'eau).",e:[["别 说 话","Bié shuō huà!","Ne parle pas !"],["你 多 喝 水 ， 别 工作 了","Nǐ duō hē shuǐ, bié gōngzuò le.","Bois beaucoup d'eau, arrête de travailler."]]},
yinggai:{t:"Devoir : 应该 yīnggāi",p:"Sujet + 应该 + verbe",x:"应该 = devoir (conseil, obligation morale). 你应该休息 = tu devrais te reposer. Négation : 不应该.",e:[["你 应该 去 医院","Nǐ yīnggāi qù yīyuàn.","Tu devrais aller à l'hôpital."],["我 头 疼","Wǒ tóu téng.","J'ai mal à la tête."]]},
gei:{t:"Donner, pour : 给 gěi",p:"给 + qqn + chose / 给 + qqn + verbe",x:"Verbe : 给我一杯水 (donne-moi un verre d'eau). Préposition (avant le verbe) : 给妈妈打电话 (téléphoner à maman).",e:[["请 给 我 一 杯 水","Qǐng gěi wǒ yì bēi shuǐ.","Donnez-moi un verre d'eau, s'il vous plaît."],["我 晚上 给 你 打 电话","Wǒ wǎnshang gěi nǐ dǎ diànhuà.","Je t'appelle ce soir."]]},
rang:{t:"Faire faire : 让 ràng",p:"A + 让 + B + verbe",x:"让 = laisser ou faire faire : 老师让我们写字 (le prof nous fait écrire des caractères). 让我介绍一下 = permettez-moi de présenter.",e:[["让 我 介绍 一下","Ràng wǒ jièshào yíxià.","Permettez-moi de faire les présentations."],["妈妈 让 我 早 点 睡 觉","Māma ràng wǒ zǎo diǎn shuì jiào.","Maman me dit de me coucher plus tôt."]]},
guo:{t:"Expérience : 过 guo",p:"Verbe + 过 (+ objet)",x:"过 après un verbe = avoir déjà fait l'expérience de. 你去过中国吗 ? (Es-tu déjà allé en Chine ?). Négation : 没 + verbe + 过.",e:[["我 去 过 中国","Wǒ qù guo Zhōngguó.","Je suis déjà allé en Chine."],["你 吃 过 北京 烤鸭 吗","Nǐ chī guo Běijīng kǎoyā ma?","As-tu déjà mangé du canard laqué ?"],["我 没 去 过 长城","Wǒ méi qù guo Chángchéng.","Je ne suis jamais allé à la Grande Muraille."]]},
wan:{t:"Terminer : verbe + 完",p:"Verbe + 完 (+ 了)",x:"完 après un verbe indique que l'action est terminée : 吃完 (finir de manger), 看完 (finir de lire/regarder).",e:[["我 看 完 这 本 书 了","Wǒ kàn wán zhè běn shū le.","J'ai fini ce livre."],["吃 完 饭 我们 去 玩 吧","Chī wán fàn wǒmen qù wán ba.","Après manger, allons nous amuser."]]},
yinwei:{t:"Cause et opposition",p:"因为… 所以… / 虽然… 但是…",x:"因为 (parce que) … 所以 (donc) … ; 虽然 (bien que) … 但是 (mais) … En chinois, on garde souvent les DEUX mots de la paire.",e:[["因为 下 雨 ， 所以 我 不 去","Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.","Comme il pleut, je n'y vais pas."],["虽然 汉语 很 难 ， 但是 很 有意思","Suīrán Hànyǔ hěn nán, dànshì hěn yǒu yìsi.","Le chinois est difficile, mais très intéressant."]]},
haishi:{t:"Ou : 还是 háishi / 或者 huòzhě",p:"A 还是 B ? / A 或者 B",x:"还是 dans une QUESTION de choix (thé ou café ?). 或者 dans une phrase AFFIRMATIVE (on peut prendre le bus ou le métro).",e:[["你 喝 茶 还是 咖啡","Nǐ hē chá háishi kāfēi?","Tu bois du thé ou du café ?"],["我们 坐 地铁 或者 出租车 去","Wǒmen zuò dìtiě huòzhě chūzūchē qù.","On y va en métro ou en taxi."]]},
ruguo:{t:"Si : 如果…就…",p:"如果 + condition, (sujet) + 就 + résultat",x:"如果 (si) annonce la condition, 就 (alors) introduit la conséquence, avant le verbe.",e:[["如果 明天 下 雨 ， 我 就 不 去 了","Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le.","S'il pleut demain, je n'irai pas."]]},
zhengzai:{t:"En train de : 正在 zhèngzài",p:"Sujet + 正在 + verbe (+ 呢)",x:"正在 (ou 在, ou 正) indique une action en cours. On ajoute souvent 呢 en fin de phrase.",e:[["我 正在 吃 饭 呢","Wǒ zhèngzài chī fàn ne.","Je suis en train de manger."],["你 在 做 什么","Nǐ zài zuò shénme?","Qu'est-ce que tu fais ?"]]},
zhe:{t:"État continu : 着 zhe",p:"Verbe + 着",x:"着 décrit un état qui dure (porter, être assis, ouvert…) : 门开着 (la porte est ouverte), 他穿着红衣服 (il porte un vêtement rouge).",e:[["门 开 着","Mén kāi zhe.","La porte est ouverte."],["她 穿 着 一 件 红 衣服","Tā chuān zhe yí jiàn hóng yīfu.","Elle porte un vêtement rouge."]]},
de2:{t:"Le complément de degré 得 de",p:"Verbe + 得 + (很) adjectif",x:"Pour juger la manière dont on fait quelque chose : 他说得很好 (il parle bien). Avec un objet, on répète le verbe : 他说汉语说得很好.",e:[["你 说 得 很 好","Nǐ shuō de hěn hǎo.","Tu parles très bien."],["她 跳 舞 跳 得 很 漂亮","Tā tiào wǔ tiào de hěn piàoliang.","Elle danse très joliment."],["我 写 得 不 好","Wǒ xiě de bù hǎo.","J'écris mal."]]},
nanrong:{t:"好 + verbe : agréable à…",p:"好吃 / 好看 / 好听 / 难 + verbe",x:"好 + verbe = agréable à… (好吃 bon, 好看 beau, 好听 joli à entendre). 难 + verbe = difficile à… (难写 difficile à écrire).",e:[["这 个 歌 很 好听","Zhè ge gē hěn hǎotīng.","Cette chanson est belle."],["汉字 很 难 写","Hànzì hěn nán xiě.","Les caractères sont difficiles à écrire."]]},
shide:{t:"Insister : 是…的",p:"Sujet + 是 + (quand/où/comment) + verbe + 的",x:"Pour parler d'une action passée en insistant sur QUAND, OÙ ou COMMENT elle s'est faite : 你是怎么来的 ? 我是坐飞机来的.",e:[["你 是 什么 时候 来 的","Nǐ shì shénme shíhou lái de?","Quand es-tu arrivé ?"],["我 是 坐 飞机 来 的","Wǒ shì zuò fēijī lái de.","Je suis venu en avion."]]},
yaole:{t:"Bientôt : 要…了",p:"(快/就)要 + verbe + 了",x:"要…了 = être sur le point de. 火车要开了 (le train va partir). 快要/就要 renforcent l'imminence.",e:[["火车 要 开 了","Huǒchē yào kāi le.","Le train va partir."],["我 就 要 回 法国 了","Wǒ jiù yào huí Fǎguó le.","Je rentre bientôt en France."]]}
};

// Dialogues : [locuteur, hanzi segmenté, pinyin, français] + questions de compréhension [question, [options], index bonne réponse]
window.DIALOGUES = {
1:{t:"Première rencontre",l:[["A","你 好","Nǐ hǎo!","Bonjour !"],["B","你 好 ！ 你 好 吗","Nǐ hǎo! Nǐ hǎo ma?","Bonjour ! Comment vas-tu ?"],["A","我 很 好 ， 谢谢","Wǒ hěn hǎo, xièxie.","Je vais bien, merci."],["B","对不起 ， 我 是 新 同学","Duìbuqǐ, wǒ shì xīn tóngxué.","Excuse-moi, je suis le nouvel élève."],["A","没关系 ， 欢迎 欢迎","Méi guānxi, huānyíng huānyíng!","Pas de souci, bienvenue !"],["B","谢谢 ！ 再见","Xièxie! Zàijiàn!","Merci ! Au revoir !"]],q:[["Comment va A ?",["Bien","Mal","Il est fatigué"],0],["Qui est B ?",["Un professeur","Un nouvel élève","Un médecin"],1]]},
2:{t:"Comment t'appelles-tu ?",l:[["王","你 好 ， 我 叫 王 小明 。 你 叫 什么 名字","Nǐ hǎo, wǒ jiào Wáng Xiǎomíng. Nǐ jiào shénme míngzi?","Bonjour, je m'appelle Wang Xiaoming. Comment t'appelles-tu ?"],["Léa","我 叫 Léa ， 我 是 法国 人","Wǒ jiào Léa, wǒ shì Fǎguó rén.","Je m'appelle Léa, je suis française."],["王","认识 你 很 高兴 ！ 你 是 学生 吗","Rènshi nǐ hěn gāoxìng! Nǐ shì xuésheng ma?","Ravi de te connaître ! Tu es étudiante ?"],["Léa","是 ， 我 是 学生 。 你 呢","Shì, wǒ shì xuésheng. Nǐ ne?","Oui, je suis étudiante. Et toi ?"],["王","我 是 老师","Wǒ shì lǎoshī.","Je suis professeur."]],q:[["Quelle est la nationalité de Léa ?",["Chinoise","Française","Anglaise"],1],["Que fait Wang Xiaoming ?",["Étudiant","Médecin","Professeur"],2]]},
3:{t:"Quel âge as-tu ?",l:[["A","你 几 岁","Nǐ jǐ suì?","Quel âge as-tu ?"],["B","我 八 岁 。 你 呢","Wǒ bā suì. Nǐ ne?","J'ai 8 ans. Et toi ?"],["A","我 十 岁 。 你 有 几 个 朋友","Wǒ shí suì. Nǐ yǒu jǐ ge péngyou?","J'ai 10 ans. Tu as combien d'amis ?"],["B","我 有 两 个 中国 朋友","Wǒ yǒu liǎng ge Zhōngguó péngyou.","J'ai deux amis chinois."]],q:[["Quel âge a B ?",["8 ans","10 ans","2 ans"],0],["Combien d'amis chinois a B ?",["Un","Deux","Dix"],1]]},
4:{t:"Ta famille",l:[["A","你 家 有 几 口 人","Nǐ jiā yǒu jǐ kǒu rén?","Combien êtes-vous dans ta famille ?"],["B","我 家 有 四 口 人 ： 爸爸 、 妈妈 、 姐姐 和 我","Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.","Nous sommes quatre : papa, maman, ma grande sœur et moi."],["A","你 姐姐 有 孩子 吗","Nǐ jiějie yǒu háizi ma?","Ta sœur a des enfants ?"],["B","她 有 一 个 女儿","Tā yǒu yí ge nǚ'ér.","Elle a une fille."],["A","你 有 狗 吗","Nǐ yǒu gǒu ma?","Tu as un chien ?"],["B","没有 狗 ， 我 有 一 个 猫","Méiyǒu gǒu, wǒ yǒu yí ge māo.","Pas de chien, j'ai un chat."]],q:[["Combien de personnes dans la famille de B ?",["Trois","Quatre","Cinq"],1],["Quel animal a B ?",["Un chien","Un poisson","Un chat"],2]]},
5:{t:"Rendez-vous",l:[["A","今天 几 号","Jīntiān jǐ hào?","On est le combien aujourd'hui ?"],["B","今天 九 号 ， 星期三","Jīntiān jiǔ hào, xīngqīsān.","Le 9, mercredi."],["A","明天 是 我 的 生日","Míngtiān shì wǒ de shēngrì!","Demain, c'est mon anniversaire !"],["B","生日 快乐 ！ 明天 晚上 我们 吃 饭 吧","Shēngrì kuàilè! Míngtiān wǎnshang wǒmen chī fàn ba.","Joyeux anniversaire ! Allons dîner demain soir."],["A","好 ， 几 点","Hǎo, jǐ diǎn?","D'accord, à quelle heure ?"],["B","七 点 半","Qī diǎn bàn.","19 h 30."]],q:[["Quand est l'anniversaire de A ?",["Aujourd'hui","Demain","Hier"],1],["À quelle heure est le dîner ?",["7 h","7 h 30","8 h"],1]]},
6:{t:"Au restaurant",l:[["服务员","你 好 ， 你们 吃 什么","Nǐ hǎo, nǐmen chī shénme?","Bonjour, que mangez-vous ?"],["A","我 看 一下 菜单 。 我 要 一 个 鱼 和 两 个 米饭","Wǒ kàn yíxià càidān. Wǒ yào yí ge yú hé liǎng ge mǐfàn.","Je regarde le menu. Je voudrais un poisson et deux riz."],["服务员","喝 什么","Hē shénme?","Qu'est-ce que vous buvez ?"],["A","一 杯 茶 ， 谢谢","Yì bēi chá, xièxie.","Un thé, merci."],["B","我 不 想 喝 茶 ， 我 要 一 杯 水","Wǒ bù xiǎng hē chá, wǒ yào yì bēi shuǐ.","Je ne veux pas de thé, je voudrais un verre d'eau."],["A","这 个 鱼 很 好吃","Zhè ge yú hěn hǎochī!","Ce poisson est délicieux !"]],q:[["Quel plat commandent-ils ?",["Du mouton","Du poisson","Des nouilles"],1],["Que boit B ?",["Du thé","Du café","De l'eau"],2]]},
7:{t:"Au marché",l:[["A","这 件 衣服 多少 钱","Zhè jiàn yīfu duōshao qián?","Combien coûte ce vêtement ?"],["B","三百 块","Sānbǎi kuài.","300 yuans."],["A","太 贵 了 ！ 便宜 一点儿 吧","Tài guì le! Piányi yìdiǎnr ba.","C'est trop cher ! Faites un petit prix."],["B","两百 五 ， 怎么样","Liǎngbǎi wǔ, zěnmeyàng?","250, ça vous va ?"],["A","有 红 的 吗","Yǒu hóng de ma?","Vous l'avez en rouge ?"],["B","有 ， 白 的 、 黑 的 、 红 的 都 有","Yǒu, bái de, hēi de, hóng de dōu yǒu.","Oui, on a du blanc, du noir et du rouge."]],q:[["Quel est le premier prix ?",["200","250","300"],2],["Quelle couleur veut A ?",["Rouge","Blanc","Noir"],0]]},
8:{t:"Où sont les toilettes ?",l:[["A","请 问 ， 洗手间 在 哪儿","Qǐng wèn, xǐshǒujiān zài nǎr?","Excusez-moi, où sont les toilettes ?"],["B","在 那儿 ， 商店 的 左边","Zài nàr, shāngdiàn de zuǒbian.","Là-bas, à gauche du magasin."],["A","我 的 手机 呢","Wǒ de shǒujī ne?","Et mon téléphone ?"],["B","在 桌子 上 ， 你 的 书 旁边","Zài zhuōzi shang, nǐ de shū pángbiān.","Sur la table, à côté de ton livre."]],q:[["Où sont les toilettes ?",["À droite du magasin","À gauche du magasin","Derrière l'école"],1],["Où est le téléphone ?",["Sur la table","Sous la chaise","Dans le sac"],0]]},
9:{t:"En taxi",l:[["司机","你 好 ， 去 哪儿","Nǐ hǎo, qù nǎr?","Bonjour, vous allez où ?"],["A","我 去 机场 。 从 这儿 到 机场 远 吗","Wǒ qù jīchǎng. Cóng zhèr dào jīchǎng yuǎn ma?","À l'aéroport. C'est loin d'ici ?"],["司机","不 太 远 ， 四十 分钟","Bú tài yuǎn, sìshí fēnzhōng.","Pas trop, 40 minutes."],["A","我 的 飞机 是 十一 点 的","Wǒ de fēijī shì shíyī diǎn de.","Mon avion est à 11 h."],["司机","没 问题","Méi wèntí!","Pas de problème !"]],q:[["Où va A ?",["À la gare","À l'hôtel","À l'aéroport"],2],["Combien de temps dure le trajet ?",["14 minutes","40 minutes","4 heures"],1]]},
10:{t:"Ce week-end",l:[["A","周末 你 想 做 什么","Zhōumò nǐ xiǎng zuò shénme?","Que veux-tu faire ce week-end ?"],["B","我 想 去 看 电影 。 你 喜欢 看 电影 吗","Wǒ xiǎng qù kàn diànyǐng. Nǐ xǐhuan kàn diànyǐng ma?","Je veux aller au cinéma. Tu aimes le cinéma ?"],["A","喜欢 ！ 但 我 星期六 要 踢 足球","Xǐhuan! Dàn wǒ xīngqīliù yào tī zúqiú.","Oui ! Mais samedi je joue au foot."],["B","那 我们 星期天 一起 去 吧","Nà wǒmen xīngqītiān yìqǐ qù ba.","Alors allons-y ensemble dimanche."]],q:[["Que fait A samedi ?",["Il nage","Il joue au foot","Il danse"],1],["Quand vont-ils au cinéma ?",["Samedi","Dimanche","Vendredi"],1]]},
11:{t:"Tu parles chinois ?",l:[["A","你 会 说 汉语 吗","Nǐ huì shuō Hànyǔ ma?","Tu parles chinois ?"],["B","会 一点儿 。 我 每 天 学习","Huì yìdiǎnr. Wǒ měi tiān xuéxí.","Un peu. J'étudie tous les jours."],["A","你 会 写 汉字 吗","Nǐ huì xiě Hànzì ma?","Tu sais écrire les caractères ?"],["B","会 写 一些 ， 可是 很 难","Huì xiě yìxiē, kěshì hěn nán.","Quelques-uns, mais c'est difficile."],["A","这 个 字 是 什么 意思","Zhè ge zì shì shénme yìsi?","Que signifie ce caractère ?"],["B","对不起 ， 我 不 知道","Duìbuqǐ, wǒ bù zhīdào.","Désolé, je ne sais pas."]],q:[["À quelle fréquence B étudie-t-il ?",["Tous les jours","Le week-end","Jamais"],0],["Que pense B des caractères ?",["Faciles","Difficiles","Inutiles"],1]]},
12:{t:"Quel temps fait-il ?",l:[["A","今天 天气 怎么样","Jīntiān tiānqì zěnmeyàng?","Quel temps fait-il aujourd'hui ?"],["B","今天 很 冷 ， 比 昨天 冷","Jīntiān hěn lěng, bǐ zuótiān lěng.","Il fait froid, plus froid qu'hier."],["A","明天 会 下 雪 吗","Míngtiān huì xià xuě ma?","Va-t-il neiger demain ?"],["B","不 会 ， 明天 是 晴 天","Bú huì, míngtiān shì qíng tiān.","Non, demain il fera beau."],["A","太 好 了 ！ 我 最 喜欢 晴 天","Tài hǎo le! Wǒ zuì xǐhuan qíng tiān.","Génial ! J'adore les journées ensoleillées."]],q:[["Comment est aujourd'hui par rapport à hier ?",["Plus chaud","Plus froid","Pareil"],1],["Quel temps demain ?",["Neige","Pluie","Soleil"],2]]},
13:{t:"Une journée chargée",l:[["A","你 每 天 几 点 起 床","Nǐ měi tiān jǐ diǎn qǐ chuáng?","À quelle heure te lèves-tu chaque jour ?"],["B","六 点 。 七 点 半 上 班","Liù diǎn. Qī diǎn bàn shàng bān.","À 6 h. Je vais au travail à 7 h 30."],["A","你 工作 忙 吗","Nǐ gōngzuò máng ma?","Ton travail est prenant ?"],["B","非常 忙 ， 我 很 累","Fēicháng máng, wǒ hěn lèi.","Très, je suis épuisé."],["A","你 吃 饭 了 吗","Nǐ chī fàn le ma?","Tu as mangé ?"],["B","还 没 吃 ， 我 已经 很 饿 了","Hái méi chī, wǒ yǐjīng hěn è le.","Pas encore, j'ai déjà très faim."]],q:[["À quelle heure B se lève-t-il ?",["6 h","7 h","7 h 30"],0],["B a-t-il mangé ?",["Oui","Non, pas encore","Il n'a pas faim"],1]]},
14:{t:"Chez le médecin",l:[["医生","你 哪儿 不 舒服","Nǐ nǎr bù shūfu?","Qu'est-ce qui ne va pas ?"],["A","我 头 疼 ， 还 有 一点儿 发 烧","Wǒ tóu téng, hái yǒu yìdiǎnr fā shāo.","J'ai mal à la tête et un peu de fièvre."],["医生","你 感冒 了 。 要 多 喝 水 ， 多 休息","Nǐ gǎnmào le. Yào duō hē shuǐ, duō xiūxi.","Vous avez un rhume. Buvez beaucoup d'eau et reposez-vous."],["A","我 应该 吃 药 吗","Wǒ yīnggāi chī yào ma?","Je dois prendre des médicaments ?"],["医生","吃 这 个 药 ， 一 天 三 次 。 别 工作 了","Chī zhè ge yào, yì tiān sān cì. Bié gōngzuò le.","Prenez ce médicament, trois fois par jour. Arrêtez de travailler."]],q:[["Qu'a le patient ?",["Un rhume","Mal au ventre","Mal aux yeux"],0],["Combien de fois par jour le médicament ?",["Une","Deux","Trois"],2]]},
15:{t:"À l'hôtel",l:[["服务员","欢迎 ！ 你 有 护照 吗","Huānyíng! Nǐ yǒu hùzhào ma?","Bienvenue ! Avez-vous votre passeport ?"],["A","有 ， 给 你","Yǒu, gěi nǐ.","Oui, tenez."],["服务员","你 的 房间 是 三零八","Nǐ de fángjiān shì sān líng bā.","Votre chambre est la 308."],["A","请 问 ， 可以 帮 我 叫 一 个 出租车 吗","Qǐng wèn, kěyǐ bāng wǒ jiào yí ge chūzūchē ma?","Pourriez-vous m'appeler un taxi ?"],["服务员","可以 ， 请 等 一下","Kěyǐ, qǐng děng yíxià.","Bien sûr, un instant."]],q:[["Quel est le numéro de chambre ?",["308","380","803"],0],["Que demande A ?",["Un taxi","Un plan","De l'eau"],0]]},
16:{t:"Tu es déjà allé à Pékin ?",l:[["A","你 去 过 北京 吗","Nǐ qù guo Běijīng ma?","Tu es déjà allé à Pékin ?"],["B","去 过 ， 去年 去 的","Qù guo, qùnián qù de.","Oui, l'année dernière."],["A","你 去 过 长城 吗","Nǐ qù guo Chángchéng ma?","Tu as vu la Grande Muraille ?"],["B","没 去 过 。 我 希望 明年 去","Méi qù guo. Wǒ xīwàng míngnián qù.","Non. J'espère y aller l'an prochain."],["A","我 有 很 多 长城 的 照片 ， 你 看","Wǒ yǒu hěn duō Chángchéng de zhàopiàn, nǐ kàn!","J'ai plein de photos de la Muraille, regarde !"]],q:[["Quand B est-il allé à Pékin ?",["L'année dernière","Cette année","Jamais"],0],["B a-t-il vu la Grande Muraille ?",["Oui","Non","Deux fois"],1]]},
17:{t:"Pourquoi tu ne viens pas ?",l:[["A","今天 晚上 你 为什么 不 来","Jīntiān wǎnshang nǐ wèi shénme bù lái?","Pourquoi tu ne viens pas ce soir ?"],["B","因为 明天 有 考试 ， 所以 我 要 准备","Yīnwèi míngtiān yǒu kǎoshì, suǒyǐ wǒ yào zhǔnbèi.","Parce que j'ai un examen demain, donc je dois réviser."],["A","你 喝 茶 还是 喝 咖啡 ？ 我 送 你","Nǐ hē chá háishi hē kāfēi? Wǒ sòng nǐ.","Tu veux du thé ou du café ? Je te l'offre."],["B","咖啡 吧 。 虽然 很 晚 了 ， 但是 我 还 要 学习","Kāfēi ba. Suīrán hěn wǎn le, dànshì wǒ hái yào xuéxí.","Un café. Il est tard, mais je dois encore étudier."]],q:[["Pourquoi B ne vient-il pas ?",["Il est malade","Il a un examen","Il travaille"],1],["Que choisit B ?",["Du thé","Du café","De l'eau"],1]]},
18:{t:"Au téléphone",l:[["A","喂 ， 你 在 做 什么","Wéi, nǐ zài zuò shénme?","Allô, qu'est-ce que tu fais ?"],["B","我 正在 吃 饭 呢","Wǒ zhèngzài chī fàn ne.","Je suis en train de manger."],["A","我 在 你 家 门口 等 着 你","Wǒ zài nǐ jiā ménkǒu děng zhe nǐ.","Je t'attends devant chez toi."],["B","啊 ！ 你 穿 着 红 衣服 吗 ？ 我 看见 你 了","À! Nǐ chuān zhe hóng yīfu ma? Wǒ kànjiàn nǐ le.","Ah ! Tu portes un vêtement rouge ? Je te vois."]],q:[["Que fait B ?",["Il dort","Il mange","Il court"],1],["Où attend A ?",["À la gare","Devant chez B","Au restaurant"],1]]},
19:{t:"Tu parles bien !",l:[["A","你 汉语 说 得 真 好","Nǐ Hànyǔ shuō de zhēn hǎo!","Tu parles vraiment bien chinois !"],["B","哪里 哪里 ， 我 说 得 不 太 好","Nǎli nǎli, wǒ shuō de bú tài hǎo.","Oh non, je ne parle pas très bien."],["A","你 学 了 多 长 时间","Nǐ xué le duō cháng shíjiān?","Tu as étudié combien de temps ?"],["B","六 个 月 。 汉字 很 难 写 ， 但是 很 有意思","Liù ge yuè. Hànzì hěn nán xiě, dànshì hěn yǒu yìsi.","Six mois. Les caractères sont durs à écrire, mais c'est passionnant."]],q:[["Depuis combien de temps B étudie-t-il ?",["6 semaines","6 mois","6 ans"],1],["Que répond B au compliment ?",["Merci beaucoup","Oh non, pas vraiment (哪里哪里)","Je sais"],1]]},
20:{t:"Le départ",l:[["A","你 是 什么 时候 来 中国 的","Nǐ shì shénme shíhou lái Zhōngguó de?","Quand es-tu venu en Chine ?"],["B","我 是 上 个 月 来 的 ， 坐 飞机 来 的","Wǒ shì shàng ge yuè lái de, zuò fēijī lái de.","Le mois dernier, en avion."],["A","你 习惯 中国 的 生活 了 吗","Nǐ xíguàn Zhōngguó de shēnghuó le ma?","Tu t'es habitué à la vie en Chine ?"],["B","习惯 了 。 可是 我 就 要 回 法国 了","Xíguàn le. Kěshì wǒ jiù yào huí Fǎguó le.","Oui. Mais je vais bientôt rentrer en France."],["A","欢迎 你 再 来","Huānyíng nǐ zài lái!","Reviens quand tu veux !"]],q:[["Comment B est-il venu ?",["En train","En avion","En bateau"],1],["Que va faire B bientôt ?",["Rentrer en France","Aller à Shanghai","Travailler"],0]]}
};

// Tons : syllabes de démonstration (caractère prononcé par la synthèse vocale)
window.TONE_SETS = [
 ["ma",["妈","麻","马","骂"],["maman","chanvre","cheval","gronder"]],
 ["ba",["八","拔","把","爸"],["huit","arracher","tenir","papa"]],
 ["shi",["诗","十","使","是"],["poème","dix","utiliser","être"]],
 ["yi",["一","姨","椅","意"],["un","tante","chaise","sens"]],
 ["tang",["汤","糖","躺","烫"],["soupe","sucre","s'allonger","brûlant"]],
 ["wen",["温","文","吻","问"],["tiède","écrit","baiser","demander"]],
 ["mai",["","埋","买","卖"],["","enterrer","acheter","vendre"]],
 ["shu",["书","熟","鼠","树"],["livre","mûr","souris","arbre"]]
];
window.INITIALS = [
 ["b","八","comme « p » français, sans souffle"],["p","朋","« p » avec un fort souffle d'air"],["m","妈","comme en français"],["f","饭","comme en français"],
 ["d","大","comme « t » français, sans souffle"],["t","他","« t » avec un fort souffle"],["n","你","comme en français"],["l","来","comme en français"],
 ["g","哥","comme « k » sans souffle"],["k","看","« k » avec souffle"],["h","好","« r » raclé du fond de la gorge (jota espagnole)"],
 ["j","鸡","« dj » doux, langue contre les dents du bas"],["q","七","« tch » soufflé, langue contre les dents du bas"],["x","小","entre « s » et « ch », sourire"],
 ["zh","中","« dj » langue recourbée vers le palais"],["ch","吃","« tch » soufflé, langue recourbée"],["sh","是","« ch » langue recourbée"],["r","热","entre « r » anglais et « j » français"],
 ["z","字","« dz »"],["c","菜","« ts » soufflé"],["s","四","« s »"],["y","有","« y » (comme i)"],["w","我","« ou »"]
];
window.FINALS = [
 ["a","大","« a » ouvert"],["o","我","« o » arrondi"],["e","喝","« e » au fond de la gorge, entre « eu » et « e »"],["i","你","« i » (mais après z/c/s/zh/ch/sh/r : son bourdonné)"],
 ["u","五","« ou »"],["ü","女","« u » français (écrit u après j/q/x/y)"],["ai","买","« aï »"],["ei","北","« eï »"],["ao","好","« ao »"],["ou","有","« o-ou »"],
 ["an","三","« an » avec n final (pas nasal)"],["en","人","« eun » avec n final"],["ang","上","« ang » sonore au fond"],["eng","冷","« eung »"],["ong","中","« oung »"],
 ["ian","天","« iène » (attention !)"],["uo","多","« ouo »"],["ie","谢","« iè »"],["iu","六","« io »"],["ui","对","« ouéï »"],["er","二","« eur » avec r anglais"]
];
window.RADICALS = [
 ["人","亻","rén","personne","你 他 们 住 休"],["口","口","kǒu","bouche","吃 喝 叫 吗 呢 唱"],["女","女","nǚ","femme","她 好 妈 姐 妹"],["子","子","zǐ","enfant","字 学 孩 好"],
 ["日","日","rì","soleil, jour","明 晴 时 早 昨"],["月","月","yuè","lune / chair","明 朋 服 脑 期"],["木","木","mù","arbre, bois","桌 椅 果 本 林"],["水","氵","shuǐ","eau","汉 没 洗 游 泳 汤"],
 ["火","灬","huǒ","feu","点 热 照 烧"],["心","忄","xīn","cœur","想 您 意 忙 快 慢"],["手","扌","shǒu","main","打 找 把 拿 推"],["言","讠","yán","parole","说 话 语 请 谁 认 识 谢"],
 ["金","钅","jīn","métal, or","钱 铅 银 钟"],["食","饣","shí","nourriture","饭 饿 馆"],["草","艹","cǎo","herbe","茶 菜 苹 药 花"],["走","辶","chuò","marche, mouvement","这 进 远 近 道 还"],
 ["门","门","mén","porte","们 问 间 闻"],["土","土","tǔ","terre","在 地 场 坐"],["衣","衤","yī","vêtement","衣 裤 衬"],["目","目","mù","œil","看 眼 睛 睡 相"],
 ["车","车","chē","véhicule","车 租 辆"],["马","马","mǎ","cheval","妈 吗 骂"],["雨","雨","yǔ","pluie","雨 雪 雷"],["足","⻊","zú","pied","跑 跳 踢 路"]
];
