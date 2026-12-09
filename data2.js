// Phrases d'exemple : mot|phrase segmentée (le mot est un des segments)|pinyin|français
window.EXAMPLES_RAW = `
你|你 是 学生 吗 ？|Nǐ shì xuésheng ma?|Tu es étudiant ?
我|我 是 法国 人 。|Wǒ shì Fǎguó rén.|Je suis français.
他|他 是 我 的 朋友 。|Tā shì wǒ de péngyou.|C'est mon ami.
她|她 很 漂亮 。|Tā hěn piàoliang.|Elle est très jolie.
我们|我们 一起 去 吧 。|Wǒmen yìqǐ qù ba.|Allons-y ensemble.
你好|你好 ， 我 叫 小明 。|Nǐ hǎo, wǒ jiào Xiǎomíng.|Bonjour, je m'appelle Xiaoming.
您|您 好 ， 请 坐 。|Nín hǎo, qǐng zuò.|Bonjour, asseyez-vous je vous prie.
再见|明天 见 ， 再见 ！|Míngtiān jiàn, zàijiàn!|À demain, au revoir !
谢谢|谢谢 你 的 帮助 。|Xièxie nǐ de bāngzhù.|Merci pour ton aide.
不客气|— 谢谢 ！ — 不客气 。|— Xièxie! — Bú kèqi.|— Merci ! — De rien.
对不起|对不起 ， 我 来 晚 了 。|Duìbuqǐ, wǒ lái wǎn le.|Désolé, je suis en retard.
没关系|没关系 ， 我 也 刚 到 。|Méi guānxi, wǒ yě gāng dào.|Pas grave, je viens d'arriver aussi.
是|这 是 我 的 书 。|Zhè shì wǒ de shū.|C'est mon livre.
不|我 不 喝 咖啡 。|Wǒ bù hē kāfēi.|Je ne bois pas de café.
吗|你 喜欢 中国 菜 吗 ？|Nǐ xǐhuan Zhōngguó cài ma?|Tu aimes la cuisine chinoise ?
好|这 个 菜 很 好 。|Zhè ge cài hěn hǎo.|Ce plat est très bon.
很|今天 很 冷 。|Jīntiān hěn lěng.|Il fait très froid aujourd'hui.
请|请 喝 茶 。|Qǐng hē chá.|Prenez du thé, je vous en prie.
欢迎|欢迎 你 来 北京 ！|Huānyíng nǐ lái Běijīng!|Bienvenue à Pékin !
叫|你 叫 什么 名字 ？|Nǐ jiào shénme míngzi?|Comment tu t'appelles ?
什么|这 是 什么 ？|Zhè shì shénme?|Qu'est-ce que c'est ?
名字|我 的 名字 叫 大卫 。|Wǒ de míngzi jiào Dàwèi.|Je m'appelle David.
姓|您 姓 什么 ？|Nín xìng shénme?|Quel est votre nom de famille ?
人|他 是 中国 人 。|Tā shì Zhōngguó rén.|Il est chinois.
中国|我 想 去 中国 。|Wǒ xiǎng qù Zhōngguó.|Je veux aller en Chine.
法国|法国 菜 很 好吃 。|Fǎguó cài hěn hǎochī.|La cuisine française est délicieuse.
哪|你 是 哪 国 人 ？|Nǐ shì nǎ guó rén?|De quel pays es-tu ?
谁|那 个 人 是 谁 ？|Nà ge rén shì shéi?|Qui est cette personne ?
呢|我 很 好 ， 你 呢 ？|Wǒ hěn hǎo, nǐ ne?|Je vais bien, et toi ?
认识|我 认识 他 。|Wǒ rènshi tā.|Je le connais.
高兴|认识 你 很 高兴 。|Rènshi nǐ hěn gāoxìng.|Enchanté de te connaître.
朋友|他 是 我 的 好 朋友 。|Tā shì wǒ de hǎo péngyou.|C'est mon bon ami.
老师|我 的 老师 是 北京 人 。|Wǒ de lǎoshī shì Běijīng rén.|Mon professeur est de Pékin.
学生|我们 都 是 学生 。|Wǒmen dōu shì xuésheng.|Nous sommes tous étudiants.
同学|他 是 我 的 同学 。|Tā shì wǒ de tóngxué.|C'est mon camarade de classe.
医生|我 妈妈 是 医生 。|Wǒ māma shì yīshēng.|Ma mère est médecin.
先生|王 先生 在 家 吗 ？|Wáng xiānsheng zài jiā ma?|M. Wang est-il à la maison ?
小姐|李 小姐 ， 你 好 ！|Lǐ xiǎojiě, nǐ hǎo!|Bonjour, mademoiselle Li !
也|我 也 是 法国 人 。|Wǒ yě shì Fǎguó rén.|Je suis aussi français.
都|我们 都 喜欢 喝 茶 。|Wǒmen dōu xǐhuan hē chá.|Nous aimons tous le thé.
一|我 有 一 个 哥哥 。|Wǒ yǒu yí ge gēge.|J'ai un grand frère.
二|今天 是 二 号 。|Jīntiān shì èr hào.|Aujourd'hui c'est le 2.
三|我 家 有 三 口 人 。|Wǒ jiā yǒu sān kǒu rén.|Nous sommes trois à la maison.
四|我 学习 汉语 四 个 月 了 。|Wǒ xuéxí Hànyǔ sì ge yuè le.|J'apprends le chinois depuis quatre mois.
五|现在 五 点 。|Xiànzài wǔ diǎn.|Il est 5 heures.
六|我 六 点 起 床 。|Wǒ liù diǎn qǐ chuáng.|Je me lève à 6 heures.
七|一 个 星期 有 七 天 。|Yí ge xīngqī yǒu qī tiān.|Une semaine a sept jours.
八|我 女儿 八 岁 。|Wǒ nǚ'ér bā suì.|Ma fille a 8 ans.
九|九 月 开始 上 课 。|Jiǔ yuè kāishǐ shàng kè.|Les cours commencent en septembre.
十|这 个 十 块 钱 。|Zhè ge shí kuài qián.|Ça coûte 10 yuans.
百|一 百 块 太 贵 了 。|Yì bǎi kuài tài guì le.|100 yuans, c'est trop cher.
千|这 件 衣服 一 千 块 。|Zhè jiàn yīfu yì qiān kuài.|Ce vêtement coûte 1000 yuans.
零|我 的 房间 是 三 零 八 。|Wǒ de fángjiān shì sān líng bā.|Ma chambre est la 308.
两|我 要 两 杯 茶 。|Wǒ yào liǎng bēi chá.|Je voudrais deux thés.
几|现在 几 点 ？|Xiànzài jǐ diǎn?|Quelle heure est-il ?
多少|这 个 多少 钱 ？|Zhè ge duōshao qián?|Combien ça coûte ?
岁|你 今年 多 大 ？ 我 二十 岁 。|Nǐ jīnnián duō dà? Wǒ èrshí suì.|Quel âge as-tu ? J'ai 20 ans.
个|我 买 了 三 个 苹果 。|Wǒ mǎi le sān ge píngguǒ.|J'ai acheté trois pommes.
第一|这 是 我 第一 次 来 中国 。|Zhè shì wǒ dì yī cì lái Zhōngguó.|C'est la première fois que je viens en Chine.
爸爸|我 爸爸 很 忙 。|Wǒ bàba hěn máng.|Mon père est très occupé.
妈妈|妈妈 ， 我 饿 了 ！|Māma, wǒ è le!|Maman, j'ai faim !
儿子|他 的 儿子 很 高 。|Tā de érzi hěn gāo.|Son fils est très grand.
女儿|她 有 一 个 女儿 。|Tā yǒu yí ge nǚ'ér.|Elle a une fille.
哥哥|我 哥哥 在 上海 工作 。|Wǒ gēge zài Shànghǎi gōngzuò.|Mon grand frère travaille à Shanghai.
姐姐|我 姐姐 是 老师 。|Wǒ jiějie shì lǎoshī.|Ma grande sœur est professeure.
弟弟|我 弟弟 喜欢 踢 足球 。|Wǒ dìdi xǐhuan tī zúqiú.|Mon petit frère aime jouer au foot.
妹妹|我 妹妹 十 岁 。|Wǒ mèimei shí suì.|Ma petite sœur a dix ans.
丈夫|她 丈夫 是 医生 。|Tā zhàngfu shì yīshēng.|Son mari est médecin.
妻子|这 是 我 妻子 。|Zhè shì wǒ qīzi.|Voici ma femme.
孩子|你 有 孩子 吗 ？|Nǐ yǒu háizi ma?|Tu as des enfants ?
家|我 家 很 大 。|Wǒ jiā hěn dà.|Ma maison est grande.
有|我 有 一 个 中国 朋友 。|Wǒ yǒu yí ge Zhōngguó péngyou.|J'ai un ami chinois.
没有|我 没有 时间 。|Wǒ méiyǒu shíjiān.|Je n'ai pas le temps.
和|我 和 妈妈 去 商店 。|Wǒ hé māma qù shāngdiàn.|Je vais au magasin avec maman.
的|这 是 谁 的 手机 ？|Zhè shì shéi de shǒujī?|À qui est ce téléphone ?
爱|我 爱 我 的 家 。|Wǒ ài wǒ de jiā.|J'aime ma famille.
狗|我 家 有 一 只 狗 。|Wǒ jiā yǒu yì zhī gǒu.|Nous avons un chien.
猫|这 只 猫 很 小 。|Zhè zhī māo hěn xiǎo.|Ce chat est tout petit.
口|你 家 有 几 口 人 ？|Nǐ jiā yǒu jǐ kǒu rén?|Combien êtes-vous dans ta famille ?
它|它 是 我 的 猫 。|Tā shì wǒ de māo.|C'est mon chat.
今天|今天 是 星期 几 ？|Jīntiān shì xīngqī jǐ?|Quel jour sommes-nous ?
明天|明天 我 去 北京 。|Míngtiān wǒ qù Běijīng.|Demain je vais à Pékin.
昨天|昨天 下 雨 了 。|Zuótiān xià yǔ le.|Il a plu hier.
年|我 在 中国 住 了 一 年 。|Wǒ zài Zhōngguó zhù le yì nián.|J'ai vécu un an en Chine.
月|我 下 个 月 回 法国 。|Wǒ xià ge yuè huí Fǎguó.|Je rentre en France le mois prochain.
日|今天 是 十二 月 九 日 。|Jīntiān shì shí'èr yuè jiǔ rì.|Nous sommes le 9 décembre.
号|你 的 生日 是 几 号 ？|Nǐ de shēngrì shì jǐ hào?|Ton anniversaire, c'est le combien ?
星期|下 个 星期 我 很 忙 。|Xià ge xīngqī wǒ hěn máng.|La semaine prochaine je suis très occupé.
点|我们 八 点 见 。|Wǒmen bā diǎn jiàn.|On se voit à 8 heures.
分钟|等 我 五 分钟 。|Děng wǒ wǔ fēnzhōng.|Attends-moi cinq minutes.
现在|你 现在 在 哪儿 ？|Nǐ xiànzài zài nǎr?|Où es-tu maintenant ?
上午|我 上午 有 课 。|Wǒ shàngwǔ yǒu kè.|J'ai cours le matin.
中午|中午 我们 一起 吃 饭 吧 。|Zhōngwǔ wǒmen yìqǐ chī fàn ba.|Déjeunons ensemble ce midi.
下午|下午 三 点 见 。|Xiàwǔ sān diǎn jiàn.|À 15 h.
早上|早上 好 ！|Zǎoshang hǎo!|Bonjour ! (le matin)
晚上|晚上 你 做 什么 ？|Wǎnshang nǐ zuò shénme?|Que fais-tu ce soir ?
时候|你 什么 时候 来 ？|Nǐ shénme shíhou lái?|Quand viens-tu ?
时间|你 有 时间 吗 ？|Nǐ yǒu shíjiān ma?|Tu as le temps ?
小时|我 每 天 学习 一 个 小时 。|Wǒ měi tiān xuéxí yí ge xiǎoshí.|J'étudie une heure par jour.
生日|生日 快乐 ！|Shēngrì kuàilè!|Joyeux anniversaire !
去年|我 去年 去 了 中国 。|Wǒ qùnián qù le Zhōngguó.|Je suis allé en Chine l'an dernier.
吃|你 想 吃 什么 ？|Nǐ xiǎng chī shénme?|Qu'est-ce que tu veux manger ?
喝|我 想 喝 水 。|Wǒ xiǎng hē shuǐ.|J'aimerais boire de l'eau.
菜|这 个 菜 太 辣 了 。|Zhè ge cài tài là le.|Ce plat est trop épicé.
米饭|我 要 一 碗 米饭 。|Wǒ yào yì wǎn mǐfàn.|Je voudrais un bol de riz.
面条|我 喜欢 吃 面条 。|Wǒ xǐhuan chī miàntiáo.|J'aime manger des nouilles.
茶|中国 人 喜欢 喝 茶 。|Zhōngguó rén xǐhuan hē chá.|Les Chinois aiment boire du thé.
水|请 给 我 一 杯 水 。|Qǐng gěi wǒ yì bēi shuǐ.|Un verre d'eau, s'il vous plaît.
咖啡|早上 我 喝 咖啡 。|Zǎoshang wǒ hē kāfēi.|Le matin je bois du café.
牛奶|孩子 每 天 喝 牛奶 。|Háizi měi tiān hē niúnǎi.|L'enfant boit du lait tous les jours.
鸡蛋|我 早上 吃 两 个 鸡蛋 。|Wǒ zǎoshang chī liǎng ge jīdàn.|Je mange deux œufs le matin.
羊肉|北京 的 羊肉 很 好吃 。|Běijīng de yángròu hěn hǎochī.|Le mouton de Pékin est délicieux.
鱼|我 不 吃 鱼 。|Wǒ bù chī yú.|Je ne mange pas de poisson.
苹果|这 个 苹果 很 大 。|Zhè ge píngguǒ hěn dà.|Cette pomme est très grosse.
水果|多 吃 水果 ！|Duō chī shuǐguǒ!|Mange plus de fruits !
西瓜|夏天 我 喜欢 吃 西瓜 。|Xiàtiān wǒ xǐhuan chī xīguā.|En été j'aime manger de la pastèque.
好吃|饺子 很 好吃 ！|Jiǎozi hěn hǎochī!|Les raviolis sont délicieux !
杯子|这 是 我 的 杯子 。|Zhè shì wǒ de bēizi.|C'est ma tasse.
饭店|这 家 饭店 很 有名 。|Zhè jiā fàndiàn hěn yǒumíng.|Ce restaurant est très connu.
想|我 想 学习 汉语 。|Wǒ xiǎng xuéxí Hànyǔ.|Je veux apprendre le chinois.
要|我 要 这 个 。|Wǒ yào zhè ge.|Je veux celui-ci.
饿|我 很 饿 ， 我们 吃 饭 吧 。|Wǒ hěn è, wǒmen chī fàn ba.|J'ai très faim, allons manger.
菜单|服务员 ， 请 给 我 菜单 。|Fúwùyuán, qǐng gěi wǒ càidān.|Serveur, le menu s'il vous plaît.
服务员|服务员 ， 买 单 ！|Fúwùyuán, mǎi dān!|Serveur, l'addition !
一下|请 等 一下 。|Qǐng děng yíxià.|Un instant, s'il vous plaît.
买|我 想 买 一 件 衣服 。|Wǒ xiǎng mǎi yí jiàn yīfu.|Je veux acheter un vêtement.
卖|这 儿 卖 水果 吗 ？|Zhèr mài shuǐguǒ ma?|Vous vendez des fruits ici ?
钱|我 没有 钱 了 。|Wǒ méiyǒu qián le.|Je n'ai plus d'argent.
块|一 共 三十 块 。|Yígòng sānshí kuài.|Ça fait 30 yuans en tout.
东西|你 买 什么 东西 ？|Nǐ mǎi shénme dōngxi?|Qu'est-ce que tu achètes ?
商店|商店 几 点 开 门 ？|Shāngdiàn jǐ diǎn kāi mén?|À quelle heure ouvre le magasin ?
贵|太 贵 了 ， 便宜 一点儿 吧 ！|Tài guì le, piányi yìdiǎnr ba!|C'est trop cher, faites un prix !
便宜|这儿 的 水果 很 便宜 。|Zhèr de shuǐguǒ hěn piányi.|Les fruits sont bon marché ici.
多|这儿 人 很 多 。|Zhèr rén hěn duō.|Il y a beaucoup de monde ici.
少|今天 人 很 少 。|Jīntiān rén hěn shǎo.|Il y a peu de monde aujourd'hui.
些|我 买 了 一 些 水果 。|Wǒ mǎi le yì xiē shuǐguǒ.|J'ai acheté quelques fruits.
件|这 件 衣服 怎么样 ？|Zhè jiàn yīfu zěnmeyàng?|Comment trouves-tu ce vêtement ?
衣服|我 要 洗 衣服 。|Wǒ yào xǐ yīfu.|Je dois laver mes vêtements.
颜色|你 喜欢 什么 颜色 ？|Nǐ xǐhuan shénme yánsè?|Quelle couleur aimes-tu ?
白|我 要 白 的 。|Wǒ yào bái de.|Je veux le blanc.
黑|外面 天 黑 了 。|Wàimiàn tiān hēi le.|Dehors, il fait nuit.
红|红 色 在 中国 是 好 颜色 。|Hóng sè zài Zhōngguó shì hǎo yánsè.|En Chine, le rouge est une couleur porte-bonheur.
本|我 买 了 一 本 书 。|Wǒ mǎi le yì běn shū.|J'ai acheté un livre.
一点儿|我 会 说 一点儿 汉语 。|Wǒ huì shuō yìdiǎnr Hànyǔ.|Je parle un peu chinois.
太|太 好 了 ！|Tài hǎo le!|Génial !
超市|我 去 超市 买 牛奶 。|Wǒ qù chāoshì mǎi niúnǎi.|Je vais au supermarché acheter du lait.
在|我 在 学校 。|Wǒ zài xuéxiào.|Je suis à l'école.
这|这 是 我 朋友 。|Zhè shì wǒ péngyou.|Voici mon ami.
那|那 是 什么 ？|Nà shì shénme?|Qu'est-ce que c'est, là-bas ?
哪儿|你 去 哪儿 ？|Nǐ qù nǎr?|Où vas-tu ?
这儿|请 坐 这儿 。|Qǐng zuò zhèr.|Asseyez-vous ici.
那儿|我 的 书 在 那儿 。|Wǒ de shū zài nàr.|Mon livre est là-bas.
里|妈妈 在 家 里 。|Māma zài jiā li.|Maman est à la maison.
上|手机 在 桌子 上 。|Shǒujī zài zhuōzi shang.|Le téléphone est sur la table.
下|猫 在 椅子 下 。|Māo zài yǐzi xià.|Le chat est sous la chaise.
前面|前面 有 一 个 超市 。|Qiánmiàn yǒu yí ge chāoshì.|Il y a un supermarché devant.
后面|学校 后面 有 一 个 医院 。|Xuéxiào hòumiàn yǒu yí ge yīyuàn.|Il y a un hôpital derrière l'école.
左边|洗手间 在 左边 。|Xǐshǒujiān zài zuǒbian.|Les toilettes sont à gauche.
右边|银行 在 右边 。|Yínháng zài yòubian.|La banque est à droite.
旁边|我 家 旁边 有 一 个 饭店 。|Wǒ jiā pángbiān yǒu yí ge fàndiàn.|Il y a un restaurant à côté de chez moi.
外|门 外 有 人 。|Mén wài yǒu rén.|Il y a quelqu'un dehors (devant la porte).
桌子|桌子 上 有 一 本 书 。|Zhuōzi shang yǒu yì běn shū.|Il y a un livre sur la table.
椅子|这 把 椅子 很 舒服 。|Zhè bǎ yǐzi hěn shūfu.|Cette chaise est très confortable.
学校|我 的 学校 很 大 。|Wǒ de xuéxiào hěn dà.|Mon école est très grande.
医院|医院 在 哪儿 ？|Yīyuàn zài nǎr?|Où est l'hôpital ?
洗手间|请 问 ， 洗手间 在 哪儿 ？|Qǐng wèn, xǐshǒujiān zài nǎr?|Excusez-moi, où sont les toilettes ?
住|你 住 在 哪儿 ？|Nǐ zhù zài nǎr?|Où habites-tu ?
去|我 想 去 长城 。|Wǒ xiǎng qù Chángchéng.|Je veux aller à la Grande Muraille.
来|你 什么 时候 来 我 家 ？|Nǐ shénme shíhou lái wǒ jiā?|Quand viens-tu chez moi ?
回|我 晚上 七 点 回 家 。|Wǒ wǎnshang qī diǎn huí jiā.|Je rentre à 19 h.
坐|我们 坐 出租车 去 吧 。|Wǒmen zuò chūzūchē qù ba.|Allons-y en taxi.
出租车|这 儿 有 出租车 吗 ？|Zhèr yǒu chūzūchē ma?|Il y a des taxis ici ?
飞机|我 坐 飞机 去 上海 。|Wǒ zuò fēijī qù Shànghǎi.|Je vais à Shanghai en avion.
公共汽车|我 每 天 坐 公共汽车 上 班 。|Wǒ měi tiān zuò gōnggòng qìchē shàng bān.|Je prends le bus tous les jours pour aller travailler.
地铁|坐 地铁 很 快 。|Zuò dìtiě hěn kuài.|Le métro, c'est rapide.
火车站|火车站 离 这儿 远 吗 ？|Huǒchēzhàn lí zhèr yuǎn ma?|La gare est loin d'ici ?
机场|我 去 机场 。|Wǒ qù jīchǎng.|Je vais à l'aéroport.
走|我们 走 吧 ！|Wǒmen zǒu ba!|Allons-y !
路|这 条 路 很 长 。|Zhè tiáo lù hěn cháng.|Cette route est très longue.
远|我 家 离 公司 很 远 。|Wǒ jiā lí gōngsī hěn yuǎn.|Ma maison est loin du bureau.
近|地铁 站 很 近 。|Dìtiě zhàn hěn jìn.|La station de métro est tout près.
离|学校 离 我 家 不 远 。|Xuéxiào lí wǒ jiā bù yuǎn.|L'école n'est pas loin de chez moi.
从|我 从 法国 来 。|Wǒ cóng Fǎguó lái.|Je viens de France.
到|我 到 了 ！|Wǒ dào le!|Je suis arrivé !
往|往 前 走 ， 再 往 右 。|Wǎng qián zǒu, zài wǎng yòu.|Allez tout droit, puis à droite.
票|我 买 了 两 张 票 。|Wǒ mǎi le liǎng zhāng piào.|J'ai acheté deux billets.
开|他 会 开 车 。|Tā huì kāi chē.|Il sait conduire.
宾馆|这 个 宾馆 很 便宜 。|Zhè ge bīnguǎn hěn piányi.|Cet hôtel est bon marché.
出|他 出 去 了 。|Tā chū qù le.|Il est sorti.
喜欢|我 喜欢 中国 。|Wǒ xǐhuan Zhōngguó.|J'aime la Chine.
看|我 在 看 书 。|Wǒ zài kàn shū.|Je lis un livre.
听|我 喜欢 听 中国 歌 。|Wǒ xǐhuan tīng Zhōngguó gē.|J'aime écouter des chansons chinoises.
电影|这 个 电影 很 好看 。|Zhè ge diànyǐng hěn hǎokàn.|Ce film est très bien.
电视|爸爸 在 看 电视 。|Bàba zài kàn diànshì.|Papa regarde la télé.
唱歌|她 唱歌 唱 得 很 好 。|Tā chàng gē chàng de hěn hǎo.|Elle chante très bien.
跳舞|我 不 会 跳舞 。|Wǒ bú huì tiào wǔ.|Je ne sais pas danser.
游泳|夏天 我们 去 游泳 。|Xiàtiān wǒmen qù yóuyǒng.|En été, on va nager.
跑步|我 每 天 早上 跑步 。|Wǒ měi tiān zǎoshang pǎobù.|Je cours tous les matins.
运动|你 喜欢 什么 运动 ？|Nǐ xǐhuan shénme yùndòng?|Quel sport aimes-tu ?
打篮球|下午 我们 去 打篮球 吧 。|Xiàwǔ wǒmen qù dǎ lánqiú ba.|Allons jouer au basket cet après-midi.
踢足球|法国 人 喜欢 踢足球 。|Fǎguó rén xǐhuan tī zúqiú.|Les Français aiment jouer au foot.
玩|周末 我们 去 哪儿 玩 ？|Zhōumò wǒmen qù nǎr wán?|Où va-t-on s'amuser ce week-end ?
旅游|我 喜欢 去 中国 旅游 。|Wǒ xǐhuan qù Zhōngguó lǚyóu.|J'aime voyager en Chine.
书|这 本 书 很 有意思 。|Zhè běn shū hěn yǒu yìsi.|Ce livre est très intéressant.
读|请 读 一下 。|Qǐng dú yíxià.|Lis ça, s'il te plaît.
一起|我们 一起 学习 吧 。|Wǒmen yìqǐ xuéxí ba.|Étudions ensemble.
吧|我们 走 吧 。|Wǒmen zǒu ba.|Allons-y.
周末|周末 你 做 什么 ？|Zhōumò nǐ zuò shénme?|Que fais-tu ce week-end ?
做|你 在 做 什么 ？|Nǐ zài zuò shénme?|Qu'est-ce que tu fais ?
会|你 会 说 汉语 吗 ？|Nǐ huì shuō Hànyǔ ma?|Tu parles chinois ?
能|你 能 帮 我 吗 ？|Nǐ néng bāng wǒ ma?|Tu peux m'aider ?
可以|我 可以 进 来 吗 ？|Wǒ kěyǐ jìn lái ma?|Je peux entrer ?
说|请 再 说 一 遍 。|Qǐng zài shuō yí biàn.|Pouvez-vous répéter ?
汉语|汉语 不 太 难 。|Hànyǔ bú tài nán.|Le chinois n'est pas si difficile.
写|你 会 写 汉字 吗 ？|Nǐ huì xiě Hànzì ma?|Tu sais écrire les caractères ?
字|这 个 字 怎么 读 ？|Zhè ge zì zěnme dú?|Comment se lit ce caractère ?
学习|我 在 学习 汉语 。|Wǒ zài xuéxí Hànyǔ.|J'apprends le chinois.
懂|你 懂 了 吗 ？|Nǐ dǒng le ma?|Tu as compris ?
知道|我 不 知道 。|Wǒ bù zhīdào.|Je ne sais pas.
意思|这 是 什么 意思 ？|Zhè shì shénme yìsi?|Qu'est-ce que ça veut dire ?
问|我 可以 问 你 一 个 问题 吗 ？|Wǒ kěyǐ wèn nǐ yí ge wèntí ma?|Je peux te poser une question ?
回答|请 回答 我 的 问题 。|Qǐng huídá wǒ de wèntí.|Réponds à ma question, s'il te plaît.
问题|没 问题 ！|Méi wèntí!|Pas de problème !
题|这 个 题 很 难 。|Zhè ge tí hěn nán.|Cet exercice est difficile.
考试|明天 有 考试 。|Míngtiān yǒu kǎoshì.|Il y a un examen demain.
课|今天 没有 课 。|Jīntiān méiyǒu kè.|Il n'y a pas cours aujourd'hui.
教室|我们 的 教室 在 二 楼 。|Wǒmen de jiàoshì zài èr lóu.|Notre salle est au premier étage.
开始|我们 开始 吧 ！|Wǒmen kāishǐ ba!|Commençons !
准备|你 准备 好 了 吗 ？|Nǐ zhǔnbèi hǎo le ma?|Tu es prêt ?
铅笔|我 没有 铅笔 。|Wǒ méiyǒu qiānbǐ.|Je n'ai pas de crayon.
天气|今天 天气 很 好 。|Jīntiān tiānqì hěn hǎo.|Il fait très beau aujourd'hui.
冷|北京 的 冬天 很 冷 。|Běijīng de dōngtiān hěn lěng.|L'hiver à Pékin est très froid.
热|今天 太 热 了 ！|Jīntiān tài rè le!|Il fait trop chaud aujourd'hui !
下雨|外面 下雨 了 。|Wàimiàn xià yǔ le.|Il pleut dehors.
雪|昨天 下 雪 了 。|Zuótiān xià xuě le.|Il a neigé hier.
晴|明天 是 晴 天 。|Míngtiān shì qíng tiān.|Demain il fera beau.
阴|今天 是 阴 天 。|Jīntiān shì yīn tiān.|Le ciel est couvert aujourd'hui.
怎么样|你 的 汉语 怎么样 ？|Nǐ de Hànyǔ zěnmeyàng?|Comment est ton chinois ?
非常|这 个 菜 非常 好吃 。|Zhè ge cài fēicháng hǎochī.|Ce plat est extrêmement bon.
真|你 真 好 ！|Nǐ zhēn hǎo!|Tu es vraiment gentil !
最|我 最 喜欢 夏天 。|Wǒ zuì xǐhuan xiàtiān.|Ma saison préférée, c'est l'été.
比|我 比 他 高 。|Wǒ bǐ tā gāo.|Je suis plus grand que lui.
觉得|我 觉得 汉语 很 有意思 。|Wǒ juéde Hànyǔ hěn yǒu yìsi.|Je trouve le chinois très intéressant.
长|她 的 头发 很 长 。|Tā de tóufa hěn cháng.|Ses cheveux sont très longs.
高|他 很 高 。|Tā hěn gāo.|Il est très grand.
大|你 多 大 ？|Nǐ duō dà?|Quel âge as-tu ?
小|这 个 房间 太 小 了 。|Zhè ge fángjiān tài xiǎo le.|Cette chambre est trop petite.
快|快 来 ！|Kuài lái!|Viens vite !
慢|请 说 慢 一点儿 。|Qǐng shuō màn yìdiǎnr.|Parlez plus lentement, s'il vous plaît.
新|这 是 我 的 新 手机 。|Zhè shì wǒ de xīn shǒujī.|C'est mon nouveau téléphone.
起床|你 几 点 起床 ？|Nǐ jǐ diǎn qǐ chuáng?|À quelle heure te lèves-tu ?
睡觉|我 十一 点 睡觉 。|Wǒ shíyī diǎn shuì jiào.|Je me couche à 23 h.
洗|吃 饭 前 要 洗 手 。|Chī fàn qián yào xǐ shǒu.|Il faut se laver les mains avant de manger.
上班|我 八 点 上班 。|Wǒ bā diǎn shàng bān.|Je commence le travail à 8 h.
工作|你 做 什么 工作 ？|Nǐ zuò shénme gōngzuò?|Quel est ton travail ?
公司|我 的 公司 在 上海 。|Wǒ de gōngsī zài Shànghǎi.|Mon entreprise est à Shanghai.
休息|你 累 了 ， 休息 一下 吧 。|Nǐ lèi le, xiūxi yíxià ba.|Tu es fatigué, repose-toi un peu.
忙|你 忙 吗 ？|Nǐ máng ma?|Tu es occupé ?
累|我 今天 很 累 。|Wǒ jīntiān hěn lèi.|Je suis très fatigué aujourd'hui.
每|我 每 天 学习 汉语 。|Wǒ měi tiān xuéxí Hànyǔ.|J'étudie le chinois tous les jours.
已经|他 已经 走 了 。|Tā yǐjīng zǒu le.|Il est déjà parti.
就|我 马上 就 来 。|Wǒ mǎshàng jiù lái.|J'arrive tout de suite.
再|请 再 说 一下 。|Qǐng zài shuō yíxià.|Répétez, s'il vous plaît.
还|你 还 要 什么 ？|Nǐ hái yào shénme?|Vous désirez autre chose ?
等|我 在 门口 等 你 。|Wǒ zài ménkǒu děng nǐ.|Je t'attends à l'entrée.
找|你 找 谁 ？|Nǐ zhǎo shéi?|Qui cherchez-vous ?
了|我 吃 了 。|Wǒ chī le.|J'ai mangé.
回家|我 想 回家 。|Wǒ xiǎng huí jiā.|Je veux rentrer à la maison.
早|你 今天 来 得 很 早 。|Nǐ jīntiān lái de hěn zǎo.|Tu es venu tôt aujourd'hui.
身体|你 身体 好 吗 ？|Nǐ shēntǐ hǎo ma?|Tu es en bonne santé ?
眼睛|她 的 眼睛 很 大 。|Tā de yǎnjing hěn dà.|Elle a de grands yeux.
生病|我 生病 了 。|Wǒ shēng bìng le.|Je suis malade.
药|这 个 药 一 天 吃 三 次 。|Zhè ge yào yì tiān chī sān cì.|Ce médicament se prend trois fois par jour.
别|别 担心 ！|Bié dānxīn!|Ne t'inquiète pas !
舒服|我 不 舒服 。|Wǒ bù shūfu.|Je ne me sens pas bien.
疼|我 肚子 疼 。|Wǒ dùzi téng.|J'ai mal au ventre.
头|我 头 疼 。|Wǒ tóu téng.|J'ai mal à la tête.
应该|你 应该 多 喝 水 。|Nǐ yīnggāi duō hē shuǐ.|Tu devrais boire beaucoup d'eau.
感冒|我 感冒 了 。|Wǒ gǎnmào le.|J'ai attrapé un rhume.
发烧|孩子 发烧 了 。|Háizi fā shāo le.|L'enfant a de la fièvre.
喂|喂 ， 你 好 ！|Wéi, nǐ hǎo!|Allô, bonjour !
打电话|我 给 妈妈 打电话 。|Wǒ gěi māma dǎ diànhuà.|J'appelle maman.
手机|我 的 手机 没 电 了 。|Wǒ de shǒujī méi diàn le.|Mon téléphone n'a plus de batterie.
电脑|我 用 电脑 工作 。|Wǒ yòng diànnǎo gōngzuò.|Je travaille sur ordinateur.
手表|这 块 手表 很 贵 。|Zhè kuài shǒubiǎo hěn guì.|Cette montre est très chère.
给|给 你 ！|Gěi nǐ!|Tiens !
送|我 送 你 一 本 书 。|Wǒ sòng nǐ yì běn shū.|Je t'offre un livre.
帮助|谢谢 你 的 帮助 ！|Xièxie nǐ de bāngzhù!|Merci de ton aide !
介绍|我 来 介绍 一下 。|Wǒ lái jièshào yíxià.|Je vais faire les présentations.
告诉|请 告诉 我 你 的 电话 。|Qǐng gàosu wǒ nǐ de diànhuà.|Donne-moi ton numéro, s'il te plaît.
让|让 我 想 一下 。|Ràng wǒ xiǎng yíxià.|Laisse-moi réfléchir.
进|请 进 ！|Qǐng jìn!|Entrez !
门|请 开 门 。|Qǐng kāi mén.|Ouvrez la porte, s'il vous plaît.
房间|我 的 房间 很 干净 。|Wǒ de fángjiān hěn gānjìng.|Ma chambre est très propre.
报纸|爷爷 在 看 报纸 。|Yéye zài kàn bàozhǐ.|Grand-père lit le journal.
大家|大家 好 ！|Dàjiā hǎo!|Bonjour à tous !
对|你 说 得 对 。|Nǐ shuō de duì.|Tu as raison.
错|对不起 ， 我 错 了 。|Duìbuqǐ, wǒ cuò le.|Pardon, j'ai eu tort.
帮|请 帮 我 一下 。|Qǐng bāng wǒ yíxià.|Aide-moi, s'il te plaît.
次|我 去 过 两 次 北京 。|Wǒ qù guo liǎng cì Běijīng.|Je suis allé deux fois à Pékin.
过|你 吃 过 饺子 吗 ？|Nǐ chī guo jiǎozi ma?|Tu as déjà mangé des raviolis ?
完|你 吃 完 了 吗 ？|Nǐ chī wán le ma?|Tu as fini de manger ?
笑|她 笑 了 。|Tā xiào le.|Elle a souri.
说话|别 说话 ！|Bié shuō huà!|Ne parle pas !
事情|我 有 一 件 事情 要 告诉 你 。|Wǒ yǒu yí jiàn shìqing yào gàosu nǐ.|J'ai quelque chose à te dire.
希望|我 希望 明年 去 中国 。|Wǒ xīwàng míngnián qù Zhōngguó.|J'espère aller en Chine l'an prochain.
可能|明天 可能 下 雨 。|Míngtiān kěnéng xià yǔ.|Il va peut-être pleuvoir demain.
旅行|我们 去 旅行 吧 ！|Wǒmen qù lǚxíng ba!|Partons en voyage !
照片|这 是 我 的 照片 。|Zhè shì wǒ de zhàopiàn.|C'est ma photo.
有名|北京 烤鸭 很 有名 。|Běijīng kǎoyā hěn yǒumíng.|Le canard laqué de Pékin est très célèbre.
长城|长城 很 长 。|Chángchéng hěn cháng.|La Grande Muraille est très longue.
上海|上海 很 大 。|Shànghǎi hěn dà.|Shanghai est très grande.
北京|北京 是 中国 的 首都 。|Běijīng shì Zhōngguó de shǒudū.|Pékin est la capitale de la Chine.
听说|我 听说 你 要 去 中国 。|Wǒ tīngshuō nǐ yào qù Zhōngguó.|J'ai entendu dire que tu allais en Chine.
为什么|你 为什么 学习 汉语 ？|Nǐ wèi shénme xuéxí Hànyǔ?|Pourquoi apprends-tu le chinois ?
因为|因为 我 喜欢 中国 。|Yīnwèi wǒ xǐhuan Zhōngguó.|Parce que j'aime la Chine.
所以|下 雨 了 ， 所以 我 不 去 。|Xià yǔ le, suǒyǐ wǒ bú qù.|Il pleut, donc je n'y vais pas.
虽然|虽然 很 累 ， 但是 我 很 高兴 。|Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.|Je suis fatigué, mais content.
但是|我 想 去 ， 但是 没有 时间 。|Wǒ xiǎng qù, dànshì méiyǒu shíjiān.|Je voudrais y aller, mais je n'ai pas le temps.
可是|这 件 衣服 很 好看 ， 可是 太 贵 了 。|Zhè jiàn yīfu hěn hǎokàn, kěshì tài guì le.|Ce vêtement est joli, mais trop cher.
还是|你 要 茶 还是 咖啡 ？|Nǐ yào chá háishi kāfēi?|Tu veux du thé ou du café ?
或者|星期六 或者 星期天 都 可以 。|Xīngqīliù huòzhě xīngqītiān dōu kěyǐ.|Samedi ou dimanche, les deux me vont.
怎么|去 机场 怎么 走 ？|Qù jīchǎng zěnme zǒu?|Comment va-t-on à l'aéroport ?
怎么办|我 的 护照 没 了 ， 怎么办 ？|Wǒ de hùzhào méi le, zěnme bàn?|J'ai perdu mon passeport, que faire ?
如果|如果 你 有 时间 ， 来 我 家 吧 。|Rúguǒ nǐ yǒu shíjiān, lái wǒ jiā ba.|Si tu as le temps, viens chez moi.
比较|今天 比较 冷 。|Jīntiān bǐjiào lěng.|Il fait plutôt froid aujourd'hui.
正在|我 正在 工作 。|Wǒ zhèngzài gōngzuò.|Je suis en train de travailler.
着|他 笑 着 说 。|Tā xiào zhe shuō.|Il dit en souriant.
穿|今天 很 冷 ， 多 穿 点儿 。|Jīntiān hěn lěng, duō chuān diǎnr.|Il fait froid, couvre-toi bien.
看见|你 看见 我 的 手机 了 吗 ？|Nǐ kànjiàn wǒ de shǒujī le ma?|Tu as vu mon téléphone ?
跑|他 跑 得 很 快 。|Tā pǎo de hěn kuài.|Il court très vite.
门口|我 在 门口 。|Wǒ zài ménkǒu.|Je suis à l'entrée.
帽子|你 的 帽子 很 好看 。|Nǐ de màozi hěn hǎokàn.|Ton chapeau est très joli.
睡|孩子 睡 了 。|Háizi shuì le.|L'enfant dort.
躺|他 躺 在 床 上 。|Tā tǎng zài chuáng shang.|Il est allongé sur le lit.
得|你 说 得 很 好 。|Nǐ shuō de hěn hǎo.|Tu parles très bien.
漂亮|这 个 地方 真 漂亮 ！|Zhè ge dìfang zhēn piàoliang!|Cet endroit est vraiment beau !
快乐|新年 快乐 ！|Xīnnián kuàilè!|Bonne année !
男|那 个 男 人 是 谁 ？|Nà ge nán rén shì shéi?|Qui est cet homme ?
女|她 是 我 的 女 朋友 。|Tā shì wǒ de nǚ péngyou.|C'est ma petite amie.
唱|我们 一起 唱 吧 。|Wǒmen yìqǐ chàng ba.|Chantons ensemble.
好看|这 个 电影 很 好看 。|Zhè ge diànyǐng hěn hǎokàn.|Ce film est très bien.
好听|这 首 歌 很 好听 。|Zhè shǒu gē hěn hǎotīng.|Cette chanson est très belle.
难|汉字 很 难 吗 ？|Hànzì hěn nán ma?|Les caractères sont difficiles ?
容易|这 个 题 很 容易 。|Zhè ge tí hěn róngyì.|Cet exercice est très facile.
认真|他 学习 很 认真 。|Tā xuéxí hěn rènzhēn.|Il étudie très sérieusement.
有意思|这 个 电影 很 有意思 。|Zhè ge diànyǐng hěn yǒu yìsi.|Ce film est très intéressant.
护照|请 给 我 看 一下 你 的 护照 。|Qǐng gěi wǒ kàn yíxià nǐ de hùzhào.|Montrez-moi votre passeport, s'il vous plaît.
银行|银行 几 点 关 门 ？|Yínháng jǐ diǎn guān mén?|À quelle heure ferme la banque ?
换|我 想 换 钱 。|Wǒ xiǎng huàn qián.|Je voudrais changer de l'argent.
钱包|我 的 钱包 不 见 了 ！|Wǒ de qiánbāo bú jiàn le!|Mon portefeuille a disparu !
地图|你 有 地图 吗 ？|Nǐ yǒu dìtú ma?|Tu as un plan ?
打算|你 打算 去 哪儿 ？|Nǐ dǎsuàn qù nǎr?|Où comptes-tu aller ?
需要|你 需要 帮助 吗 ？|Nǐ xūyào bāngzhù ma?|Tu as besoin d'aide ?
帮忙|谢谢 你 帮忙 ！|Xièxie nǐ bāng máng!|Merci pour ton coup de main !
迟到|对不起 ， 我 迟到 了 。|Duìbuqǐ, wǒ chídào le.|Désolé, je suis en retard.
习惯|我 习惯 了 中国 菜 。|Wǒ xíguàn le Zhōngguó cài.|Je me suis habitué à la cuisine chinoise.
中文|你 的 中文 很 好 ！|Nǐ de Zhōngwén hěn hǎo!|Ton chinois est très bon !
外国人|这儿 有 很 多 外国人 。|Zhèr yǒu hěn duō wàiguórén.|Il y a beaucoup d'étrangers ici.
饭|我们 去 吃 饭 吧 。|Wǒmen qù chī fàn ba.|Allons manger.
米|我 家 离 学校 五百 米 。|Wǒ jiā lí xuéxiào wǔbǎi mǐ.|Ma maison est à 500 mètres de l'école.
就要…了|火车 就要 开 了 。|Huǒchē jiù yào kāi le.|Le train va bientôt partir.
`;

// Notes culturelles par unité
window.CULTURE = {
1:["Le 你好 n'est pas si courant","Entre proches, les Chinois disent rarement 你好 : on préfère 吃了吗 ? (« Tu as mangé ? ») ou on appelle la personne par son nom. Pour un inconnu, 你好 reste parfait. Avec une personne âgée ou un client, utilise 您好."],
2:["Le nom de famille d'abord","En chinois, le nom de famille vient en premier : dans 王小明, Wáng est le nom, Xiǎomíng le prénom. On appelle souvent les gens 小王 (jeune Wang) ou 老王 (vieux Wang), selon l'âge, de façon affectueuse."],
3:["Les nombres porte-bonheur","Le 8 (bā) sonne comme 发 (fā, prospérer) : c'est le nombre fétiche. Le 4 (sì) ressemble à 死 (sǐ, mourir) : beaucoup d'immeubles n'ont pas de 4e étage. On compte aussi sur ses doigts d'une seule main jusqu'à 10, avec des gestes spéciaux pour 6 à 10."],
4:["Frère aîné ou cadet ?","Le chinois précise toujours l'âge relatif : 哥哥 (grand frère) et 弟弟 (petit frère). On appelle aussi les amis plus âgés 哥 ou 姐, et les inconnus âgés 叔叔 (tonton) ou 阿姨 (tata)."],
5:["La date à l'envers","Les Chinois écrivent la date du plus grand au plus petit : 2026年12月9日. Le Nouvel An chinois (春节) suit le calendrier lunaire et tombe entre fin janvier et mi-février : c'est la plus grande migration humaine au monde."],
6:["Au restaurant","On partage tous les plats au centre de la table. Pour appeler le serveur, on dit 服务员 ! assez fort, c'est normal. Ne plante jamais tes baguettes verticalement dans le riz : cela évoque l'encens des funérailles. Et pas de pourboire en Chine."],
7:["On paie avec son téléphone","En Chine, presque tout se paie avec WeChat Pay (微信支付) ou Alipay (支付宝), même au marché. Les étrangers peuvent maintenant lier leur carte bancaire à ces applis. Au marché, marchander est normal : commence à la moitié du prix."],
8:["Les toilettes","Dans les lieux publics, cherche 洗手间 ou 厕所. Pense à avoir des mouchoirs : le papier n'est pas toujours fourni. 男 = hommes, 女 = femmes : deux caractères à connaître absolument !"],
9:["Prendre un taxi","Montre l'adresse en caractères au chauffeur : beaucoup ne lisent pas le pinyin. Les applis comme DiDi (滴滴) sont très pratiques. Le métro est propre, rapide et bon marché, et toutes les annonces existent aussi en anglais."],
10:["Les loisirs des Chinois","Le soir, sur les places publiques, des groupes de retraités dansent (广场舞) en musique. Le karaoké (KTV) est une institution entre amis et collègues. Les jeux de mahjong (麻将) sont partout."],
11:["Le chinois, une langue simple ?","Le chinois n'a ni conjugaison, ni genre, ni pluriel, ni articles ! La difficulté, ce sont les tons et les caractères. Bonne nouvelle : 1000 caractères suffisent pour comprendre environ 90 % d'un texte courant."],
12:["Un pays, plusieurs climats","Pékin a des hivers secs et glacials (−10 °C) et des étés chauds. Canton est tropical. Shanghai est humide toute l'année. Le 晴天 (temps clair) est souvent l'occasion de dire 天气真好 !"],
13:["Le rythme de travail","Beaucoup d'entreprises pratiquent la sieste après le déjeuner (午休). Le petit-déjeuner chinois est salé : bouillie de riz (粥), brioches vapeur (包子), beignets (油条) et lait de soja (豆浆)."],
14:["Boire de l'eau chaude","Le conseil universel en Chine : 多喝热水 ! (Bois de l'eau chaude !). Les Chinois boivent rarement de l'eau glacée. À l'hôpital, on paie souvent avant la consultation, et les pharmacies (药店) sont partout."],
15:["Offrir un cadeau","On offre et on reçoit avec les deux mains. Le cadeau est souvent refusé deux ou trois fois par politesse avant d'être accepté, et on ne l'ouvre pas devant la personne. Évite les horloges (送钟 sonne comme « accompagner jusqu'à la mort »)."],
16:["Les incontournables","Grande Muraille (长城), Cité interdite (故宫), soldats de terre cuite à Xi'an (兵马俑), Bund de Shanghai (外滩), montagnes de Guilin (桂林)… Un proverbe dit : 不到长城非好汉 (Celui qui n'a pas vu la Muraille n'est pas un brave)."],
17:["Dire non poliment","Les Chinois évitent souvent le « non » direct. 不太方便 (pas très pratique) ou 我考虑一下 (je vais y réfléchir) signifient souvent « non ». Préserver la « face » (面子) de chacun est très important."],
18:["WeChat, l'appli à tout faire","微信 (WeChat) sert à discuter, payer, réserver, prendre un taxi, commander à manger… On échange son contact en scannant un QR code : 我扫你 (je te scanne) !"],
19:["Répondre à un compliment","Si on te dit 你的汉语说得很好 !, la modestie veut qu'on réponde 哪里哪里 (où ça, où ça ?) ou 还差得远 (je suis encore loin du compte), plutôt que « merci »."],
20:["Bien voyager en Chine","Garde toujours ton passeport sur toi (hôtels, trains, sites). Installe un VPN avant de partir si tu veux tes applis habituelles. Et n'hésite pas à parler : les Chinois sont ravis quand un étranger fait l'effort de parler leur langue !"]
};

// Guide de survie : catégories de phrases utiles [hanzi segmenté, pinyin, français]
window.PHRASES = [
["Urgences","急",[["救命 ！","Jiùmìng!","Au secours !"],["请 叫 救护车 。","Qǐng jiào jiùhùchē.","Appelez une ambulance."],["我 需要 医生 。","Wǒ xūyào yīshēng.","J'ai besoin d'un médecin."],["我 的 护照 丢 了 。","Wǒ de hùzhào diū le.","J'ai perdu mon passeport."],["警察 ！","Jǐngchá!","Police !"],["我 迷路 了 。","Wǒ mílù le.","Je suis perdu."],["我 对 花生 过敏 。","Wǒ duì huāshēng guòmǐn.","Je suis allergique aux arachides."],["附近 有 药店 吗 ？","Fùjìn yǒu yàodiàn ma?","Y a-t-il une pharmacie près d'ici ?"]]],
["Restaurant","吃",[["两 位 。","Liǎng wèi.","Deux personnes."],["有 菜单 吗 ？","Yǒu càidān ma?","Vous avez un menu ?"],["我 要 这 个 。","Wǒ yào zhè ge.","Je voudrais ceci."],["不 要 辣 。","Bú yào là.","Pas épicé."],["微 辣 。","Wēi là.","Légèrement épicé."],["我 不 吃 肉 。","Wǒ bù chī ròu.","Je ne mange pas de viande."],["买 单 ！","Mǎi dān!","L'addition !"],["可以 打包 吗 ？","Kěyǐ dǎbāo ma?","On peut emporter les restes ?"]]],
["Transport","车",[["去 这 个 地方 。","Qù zhè ge dìfang.","Allez à cet endroit."],["请 打 表 。","Qǐng dǎ biǎo.","Mettez le compteur, s'il vous plaît."],["在 这儿 停 。","Zài zhèr tíng.","Arrêtez-vous ici."],["地铁 站 在 哪儿 ？","Dìtiě zhàn zài nǎr?","Où est la station de métro ?"],["一 张 去 上海 的 票 。","Yì zhāng qù Shànghǎi de piào.","Un billet pour Shanghai."],["几 点 出发 ？","Jǐ diǎn chūfā?","À quelle heure part-on ?"],["要 多 长 时间 ？","Yào duō cháng shíjiān?","Combien de temps faut-il ?"],["往 左 拐 / 往 右 拐 。","Wǎng zuǒ guǎi / wǎng yòu guǎi.","Tournez à gauche / à droite."]]],
["Hôtel","住",[["我 预订 了 房间 。","Wǒ yùdìng le fángjiān.","J'ai réservé une chambre."],["有 空 房间 吗 ？","Yǒu kòng fángjiān ma?","Avez-vous une chambre libre ?"],["一 晚 多少 钱 ？","Yì wǎn duōshao qián?","Combien la nuit ?"],["WiFi 密码 是 多少 ？","WiFi mìmǎ shì duōshao?","Quel est le mot de passe du WiFi ?"],["几 点 退 房 ？","Jǐ diǎn tuì fáng?","À quelle heure faut-il libérer la chambre ?"],["空调 坏 了 。","Kōngtiáo huài le.","La climatisation est en panne."],["可以 寄存 行李 吗 ？","Kěyǐ jìcún xíngli ma?","Je peux laisser mes bagages ?"],["含 早餐 吗 ？","Hán zǎocān ma?","Le petit-déjeuner est inclus ?"]]],
["Achats","买",[["多少 钱 ？","Duōshao qián?","Combien ?"],["太 贵 了 ！","Tài guì le!","Trop cher !"],["便宜 一点儿 吧 。","Piányi yìdiǎnr ba.","Faites-moi un prix."],["可以 试 一下 吗 ？","Kěyǐ shì yíxià ma?","Je peux essayer ?"],["有 大 一点儿 的 吗 ？","Yǒu dà yìdiǎnr de ma?","Vous avez plus grand ?"],["可以 刷 卡 吗 ？","Kěyǐ shuā kǎ ma?","Je peux payer par carte ?"],["我 只是 看看 。","Wǒ zhǐshì kànkan.","Je regarde seulement."],["我 要 了 。","Wǒ yào le.","Je le prends."]]],
["Conversation","聊",[["我 是 法国 人 。","Wǒ shì Fǎguó rén.","Je suis français(e)."],["我 的 中文 不 太 好 。","Wǒ de Zhōngwén bú tài hǎo.","Mon chinois n'est pas très bon."],["请 说 慢 一点儿 。","Qǐng shuō màn yìdiǎnr.","Parlez plus lentement."],["我 听 不 懂 。","Wǒ tīng bu dǒng.","Je ne comprends pas (à l'oral)."],["请 再 说 一 遍 。","Qǐng zài shuō yí biàn.","Pouvez-vous répéter ?"],["这 个 用 中文 怎么 说 ？","Zhè ge yòng Zhōngwén zěnme shuō?","Comment dit-on ça en chinois ?"],["加 个 微信 吧 ！","Jiā ge Wēixìn ba!","Ajoutons-nous sur WeChat !"],["可以 拍 照 吗 ？","Kěyǐ pāi zhào ma?","Je peux prendre une photo ?"]]],
["Politesse","礼",[["麻烦 你 。","Máfan nǐ.","Désolé de vous déranger (merci d'avance)."],["请 问 …","Qǐng wèn…","Excusez-moi, puis-je demander…"],["不 好 意思 。","Bù hǎo yìsi.","Excusez-moi (gêne légère)."],["辛苦 了 ！","Xīnkǔ le!","Merci pour ta peine !"],["慢 走 ！","Màn zǒu!","Rentrez bien ! (à qqn qui part)"],["干杯 ！","Gānbēi!","Santé ! (cul sec)"],["一路 平安 ！","Yílù píng'ān!","Bon voyage !"],["哪里 哪里 。","Nǎli nǎli.","Oh, pas du tout (réponse à un compliment)."]]]
];

// Histoires graduées : t, u (unité requise), lignes [hanzi segmenté, pinyin, français], questions
window.STORIES = [
{t:"Le nouveau voisin",u:2,l:[["我 叫 马克 ， 我 是 法国 人 。","Wǒ jiào Mǎkè, wǒ shì Fǎguó rén.","Je m'appelle Marc, je suis français."],["我 是 学生 ， 我 在 北京 学习 汉语 。","Wǒ shì xuésheng, wǒ zài Běijīng xuéxí Hànyǔ.","Je suis étudiant, j'apprends le chinois à Pékin."],["今天 ， 我 认识 了 一 个 新 朋友 。","Jīntiān, wǒ rènshi le yí ge xīn péngyou.","Aujourd'hui, je me suis fait un nouvel ami."],["他 叫 王 明 ， 他 是 中国 人 。","Tā jiào Wáng Míng, tā shì Zhōngguó rén.","Il s'appelle Wang Ming, il est chinois."],["王 明 是 老师 ， 他 也 住 在 这儿 。","Wáng Míng shì lǎoshī, tā yě zhù zài zhèr.","Wang Ming est professeur, il habite ici aussi."],["他 说 ： 认识 你 很 高兴 ！","Tā shuō: Rènshi nǐ hěn gāoxìng!","Il dit : « Ravi de te connaître ! »"],["我 也 很 高兴 。","Wǒ yě hěn gāoxìng.","Moi aussi, je suis très content."]],q:[["Où Marc étudie-t-il ?",["À Shanghai","À Pékin","À Paris"],1],["Que fait Wang Ming ?",["Il est médecin","Il est étudiant","Il est professeur"],2]]},
{t:"La famille de Lili",u:4,l:[["这 是 丽丽 的 家 。","Zhè shì Lìli de jiā.","Voici la famille de Lili."],["丽丽 家 有 五 口 人 。","Lìli jiā yǒu wǔ kǒu rén.","Ils sont cinq dans la famille de Lili."],["她 爸爸 是 医生 ， 她 妈妈 是 老师 。","Tā bàba shì yīshēng, tā māma shì lǎoshī.","Son père est médecin, sa mère est professeure."],["她 有 一 个 哥哥 和 一 个 妹妹 。","Tā yǒu yí ge gēge hé yí ge mèimei.","Elle a un grand frère et une petite sœur."],["哥哥 二十 岁 ， 妹妹 八 岁 。","Gēge èrshí suì, mèimei bā suì.","Son frère a 20 ans, sa sœur 8 ans."],["她 家 还 有 一 只 猫 ， 没有 狗 。","Tā jiā hái yǒu yì zhī māo, méiyǒu gǒu.","Ils ont aussi un chat, mais pas de chien."],["丽丽 很 爱 她 的 家 。","Lìli hěn ài tā de jiā.","Lili aime beaucoup sa famille."]],q:[["Combien sont-ils dans la famille ?",["Quatre","Cinq","Six"],1],["Quel âge a la petite sœur ?",["8 ans","10 ans","20 ans"],0],["Quel animal ont-ils ?",["Un chien","Un chat","Un poisson"],1]]},
{t:"Un dîner d'anniversaire",u:6,l:[["今天 是 十月 八 号 ， 是 小 张 的 生日 。","Jīntiān shì shíyuè bā hào, shì Xiǎo Zhāng de shēngrì.","Aujourd'hui c'est le 8 octobre, l'anniversaire de Xiao Zhang."],["晚上 七 点 ， 我们 去 饭店 吃 饭 。","Wǎnshang qī diǎn, wǒmen qù fàndiàn chī fàn.","À 19 h, nous allons dîner au restaurant."],["服务员 说 ： 欢迎 ！ 你们 吃 什么 ？","Fúwùyuán shuō: Huānyíng! Nǐmen chī shénme?","Le serveur dit : « Bienvenue ! Que prenez-vous ? »"],["我们 要 了 鱼 、 羊肉 和 面条 。","Wǒmen yào le yú, yángròu hé miàntiáo.","Nous commandons du poisson, du mouton et des nouilles."],["小 张 不 喝 咖啡 ， 他 喝 茶 。","Xiǎo Zhāng bù hē kāfēi, tā hē chá.","Xiao Zhang ne boit pas de café, il boit du thé."],["菜 非常 好吃 ！","Cài fēicháng hǎochī!","Les plats sont délicieux !"],["我们 说 ： 生日 快乐 ！","Wǒmen shuō: Shēngrì kuàilè!","Nous disons : « Joyeux anniversaire ! »"]],q:[["À quelle heure dînent-ils ?",["18 h","19 h","20 h"],1],["Que boit Xiao Zhang ?",["Du café","Du lait","Du thé"],2]]},
{t:"Au marché de nuit",u:7,l:[["周末 ， 我 和 朋友 去 夜市 。","Zhōumò, wǒ hé péngyou qù yèshì.","Le week-end, je vais au marché de nuit avec un ami."],["夜市 人 很 多 ， 东西 也 很 多 。","Yèshì rén hěn duō, dōngxi yě hěn duō.","Il y a beaucoup de monde et beaucoup de choses."],["我 看见 一 件 红 衣服 ， 很 漂亮 。","Wǒ kànjiàn yí jiàn hóng yīfu, hěn piàoliang.","Je vois un vêtement rouge, très joli."],["我 问 ： 这 件 衣服 多少 钱 ？","Wǒ wèn: Zhè jiàn yīfu duōshao qián?","Je demande : « Combien coûte ce vêtement ? »"],["老板 说 ： 两百 块 。","Lǎobǎn shuō: Liǎngbǎi kuài.","Le patron dit : « 200 yuans. »"],["太 贵 了 ！ 一百 块 ， 怎么样 ？","Tài guì le! Yìbǎi kuài, zěnmeyàng?","« Trop cher ! 100 yuans, ça vous va ? »"],["最后 ， 我 一百 二十 块 买 了 。","Zuìhòu, wǒ yìbǎi èrshí kuài mǎi le.","Finalement, je l'ai acheté 120 yuans."]],q:[["Quelle couleur est le vêtement ?",["Blanc","Noir","Rouge"],2],["À quel prix l'achète-t-il ?",["100","120","200"],1]]},
{t:"Perdu dans la ville",u:9,l:[["今天 我 想 去 火车站 。","Jīntiān wǒ xiǎng qù huǒchēzhàn.","Aujourd'hui, je veux aller à la gare."],["可是 我 不 知道 怎么 走 。","Kěshì wǒ bù zhīdào zěnme zǒu.","Mais je ne sais pas comment y aller."],["我 问 一 个 人 ： 请 问 ， 火车站 在 哪儿 ？","Wǒ wèn yí ge rén: Qǐng wèn, huǒchēzhàn zài nǎr?","Je demande à quelqu'un : « Excusez-moi, où est la gare ? »"],["他 说 ： 火车站 离 这儿 很 远 。","Tā shuō: Huǒchēzhàn lí zhèr hěn yuǎn.","Il dit : « La gare est loin d'ici. »"],["你 坐 地铁 吧 ， 地铁 站 在 前面 。","Nǐ zuò dìtiě ba, dìtiě zhàn zài qiánmiàn.","« Prends le métro, la station est devant. »"],["从 这儿 到 火车站 ， 坐 地铁 二十 分钟 。","Cóng zhèr dào huǒchēzhàn, zuò dìtiě èrshí fēnzhōng.","D'ici à la gare, c'est 20 minutes de métro."],["我 说 ： 谢谢 ！ 他 说 ： 不客气 。","Wǒ shuō: Xièxie! Tā shuō: Bú kèqi.","Je dis « Merci ! », il répond « De rien. »"]],q:[["Où veut-il aller ?",["À l'aéroport","À la gare","À l'hôtel"],1],["Combien de temps en métro ?",["10 minutes","20 minutes","40 minutes"],1]]},
{t:"Le week-end sportif",u:10,l:[["我 的 朋友 大卫 非常 喜欢 运动 。","Wǒ de péngyou Dàwèi fēicháng xǐhuan yùndòng.","Mon ami David adore le sport."],["他 每 天 早上 六 点 起 床 去 跑步 。","Tā měi tiān zǎoshang liù diǎn qǐ chuáng qù pǎobù.","Il se lève chaque matin à 6 h pour courir."],["星期六 他 打 篮球 ， 星期天 他 去 游泳 。","Xīngqīliù tā dǎ lánqiú, xīngqītiān tā qù yóuyǒng.","Le samedi il joue au basket, le dimanche il va nager."],["我 不 喜欢 运动 ， 我 喜欢 看 电影 。","Wǒ bù xǐhuan yùndòng, wǒ xǐhuan kàn diànyǐng.","Moi, je n'aime pas le sport, j'aime le cinéma."],["大卫 说 ： 我们 一起 去 跑步 吧 ！","Dàwèi shuō: Wǒmen yìqǐ qù pǎobù ba!","David dit : « Allons courir ensemble ! »"],["我 说 ： 好 吧 … 但是 不 要 六 点 ！","Wǒ shuō: Hǎo ba… dànshì bú yào liù diǎn!","Je dis : « D'accord… mais pas à 6 h ! »"]],q:[["Que fait David le dimanche ?",["Du basket","De la natation","Du foot"],1],["Qu'aime le narrateur ?",["Le sport","Le cinéma","La danse"],1]]},
{t:"Une journée froide",u:12,l:[["今天 天气 很 冷 ， 比 昨天 冷 多 了 。","Jīntiān tiānqì hěn lěng, bǐ zuótiān lěng duō le.","Aujourd'hui il fait très froid, bien plus qu'hier."],["外面 下 雪 了 。","Wàimiàn xià xuě le.","Dehors, il neige."],["我 穿 了 很 多 衣服 。","Wǒ chuān le hěn duō yīfu.","J'ai mis beaucoup de vêtements."],["我 觉得 北京 的 冬天 太 冷 了 。","Wǒ juéde Běijīng de dōngtiān tài lěng le.","Je trouve l'hiver pékinois trop froid."],["但是 雪 很 漂亮 ！","Dànshì xuě hěn piàoliang!","Mais la neige est très belle !"],["我 最 喜欢 和 朋友 一起 在 雪 里 玩 。","Wǒ zuì xǐhuan hé péngyou yìqǐ zài xuě li wán.","Ce que je préfère, c'est jouer dans la neige avec mes amis."],["明天 是 晴 天 ， 会 热 一点儿 。","Míngtiān shì qíng tiān, huì rè yìdiǎnr.","Demain il fera beau, un peu plus chaud."]],q:[["Quel temps fait-il ?",["Il pleut","Il neige","Il fait chaud"],1],["Et demain ?",["Ensoleillé","Neige","Pluie"],0]]},
{t:"Une journée chargée",u:13,l:[["我 是 上海 一 家 公司 的 职员 。","Wǒ shì Shànghǎi yì jiā gōngsī de zhíyuán.","Je suis employé dans une entreprise de Shanghai."],["我 每 天 七 点 起 床 ， 八 点 上 班 。","Wǒ měi tiān qī diǎn qǐ chuáng, bā diǎn shàng bān.","Je me lève à 7 h et je commence à 8 h."],["我 的 工作 很 忙 ， 我 常常 很 累 。","Wǒ de gōngzuò hěn máng, wǒ chángcháng hěn lèi.","Mon travail est prenant, je suis souvent fatigué."],["中午 我 在 公司 吃 饭 ， 休息 一 个 小时 。","Zhōngwǔ wǒ zài gōngsī chī fàn, xiūxi yí ge xiǎoshí.","À midi je mange au bureau et je me repose une heure."],["晚上 六 点 ， 我 坐 地铁 回 家 。","Wǎnshang liù diǎn, wǒ zuò dìtiě huí jiā.","À 18 h, je rentre en métro."],["回 家 以后 ， 我 已经 很 饿 了 。","Huí jiā yǐhòu, wǒ yǐjīng hěn è le.","Une fois rentré, j'ai déjà très faim."],["吃 完 饭 ， 我 学习 一 个 小时 汉语 。","Chī wán fàn, wǒ xuéxí yí ge xiǎoshí Hànyǔ.","Après le repas, j'étudie le chinois une heure."]],q:[["À quelle heure commence-t-il ?",["7 h","8 h","9 h"],1],["Comment rentre-t-il ?",["En bus","En taxi","En métro"],2]]},
{t:"Chez le médecin",u:14,l:[["昨天 晚上 ， 我 觉得 不 舒服 。","Zuótiān wǎnshang, wǒ juéde bù shūfu.","Hier soir, je ne me sentais pas bien."],["今天 早上 ， 我 头 疼 ， 还 发 烧 了 。","Jīntiān zǎoshang, wǒ tóu téng, hái fā shāo le.","Ce matin, j'avais mal à la tête et de la fièvre."],["我 去 医院 看 医生 。","Wǒ qù yīyuàn kàn yīshēng.","Je suis allé voir le médecin à l'hôpital."],["医生 说 ： 你 感冒 了 ， 别 担心 。","Yīshēng shuō: Nǐ gǎnmào le, bié dānxīn.","Le médecin dit : « Vous avez un rhume, ne vous inquiétez pas. »"],["你 应该 多 喝 水 ， 多 休息 。","Nǐ yīnggāi duō hē shuǐ, duō xiūxi.","« Buvez beaucoup d'eau et reposez-vous. »"],["这 个 药 一 天 吃 两 次 。","Zhè ge yào yì tiān chī liǎng cì.","« Prenez ce médicament deux fois par jour. »"],["我 回 家 睡 了 一 天 ， 现在 好 多 了 。","Wǒ huí jiā shuì le yì tiān, xiànzài hǎo duō le.","J'ai dormi toute la journée, je vais beaucoup mieux."]],q:[["Quel est le diagnostic ?",["Un rhume","Une allergie","Rien"],0],["Combien de fois par jour le médicament ?",["Une","Deux","Trois"],1]]},
{t:"Mon premier voyage en Chine",u:16,l:[["去年 ， 我 第一 次 去 了 中国 。","Qùnián, wǒ dì yī cì qù le Zhōngguó.","L'an dernier, je suis allé en Chine pour la première fois."],["我 在 中国 旅游 了 一 个 月 。","Wǒ zài Zhōngguó lǚyóu le yí ge yuè.","J'ai voyagé un mois en Chine."],["我 去 过 北京 和 上海 ， 也 去 过 长城 。","Wǒ qù guo Běijīng hé Shànghǎi, yě qù guo Chángchéng.","Je suis allé à Pékin et à Shanghai, et aussi à la Grande Muraille."],["我 吃 过 北京 烤鸭 ， 非常 好吃 ！","Wǒ chī guo Běijīng kǎoyā, fēicháng hǎochī!","J'ai goûté au canard laqué, c'était délicieux !"],["但是 那 时候 我 不 会 说 汉语 。","Dànshì nà shíhou wǒ bú huì shuō Hànyǔ.","Mais à l'époque je ne parlais pas chinois."],["所以 我 现在 每 天 学习 。","Suǒyǐ wǒ xiànzài měi tiān xuéxí.","Alors maintenant j'étudie tous les jours."],["我 希望 明年 再 去 ， 和 中国 人 说话 ！","Wǒ xīwàng míngnián zài qù, hé Zhōngguó rén shuō huà!","J'espère y retourner l'an prochain et parler avec les Chinois !"]],q:[["Combien de temps a duré le voyage ?",["Une semaine","Un mois","Un an"],1],["Pourquoi étudie-t-il maintenant ?",["Pour un examen","Il ne parlait pas chinois là-bas","Pour son travail"],1]]},
{t:"Pourquoi j'apprends le chinois",u:17,l:[["很 多 人 问 我 ： 你 为什么 学习 汉语 ？","Hěn duō rén wèn wǒ: Nǐ wèi shénme xuéxí Hànyǔ?","Beaucoup de gens me demandent : « Pourquoi apprends-tu le chinois ? »"],["因为 我 觉得 汉字 很 漂亮 。","Yīnwèi wǒ juéde Hànzì hěn piàoliang.","Parce que je trouve les caractères très beaux."],["虽然 汉语 很 难 ， 但是 很 有意思 。","Suīrán Hànyǔ hěn nán, dànshì hěn yǒu yìsi.","Même si le chinois est difficile, c'est passionnant."],["如果 我 会 说 汉语 ， 就 可以 和 中国 朋友 聊天 。","Rúguǒ wǒ huì shuō Hànyǔ, jiù kěyǐ hé Zhōngguó péngyou liáotiān.","Si je parle chinois, je pourrai discuter avec mes amis chinois."],["我 每 天 学习 ， 有时候 在 家 ， 有时候 在 咖啡 馆 。","Wǒ měi tiān xuéxí, yǒushíhou zài jiā, yǒushíhou zài kāfēi guǎn.","J'étudie tous les jours, parfois chez moi, parfois au café."],["你 呢 ？ 你 为什么 学习 汉语 ？","Nǐ ne? Nǐ wèi shénme xuéxí Hànyǔ?","Et toi ? Pourquoi apprends-tu le chinois ?"]],q:[["Que pense-t-il des caractères ?",["Ils sont laids","Ils sont beaux","Ils sont inutiles"],1],["Que pourra-t-il faire s'il parle chinois ?",["Travailler en Chine","Discuter avec ses amis chinois","Passer un examen"],1]]},
{t:"Le départ",u:20,l:[["明天 我 就要 回 法国 了 。","Míngtiān wǒ jiù yào huí Fǎguó le.","Demain, je rentre en France."],["我 是 三 个 月 以前 来 中国 的 。","Wǒ shì sān ge yuè yǐqián lái Zhōngguó de.","Je suis arrivé en Chine il y a trois mois."],["现在 我 已经 习惯 了 这儿 的 生活 。","Xiànzài wǒ yǐjīng xíguàn le zhèr de shēnghuó.","Maintenant je me suis habitué à la vie ici."],["我 的 中文 比 以前 好 多 了 。","Wǒ de Zhōngwén bǐ yǐqián hǎo duō le.","Mon chinois est bien meilleur qu'avant."],["我 的 中国 朋友 送 我 去 机场 。","Wǒ de Zhōngguó péngyou sòng wǒ qù jīchǎng.","Mes amis chinois m'accompagnent à l'aéroport."],["他们 说 ： 一路 平安 ！ 欢迎 你 再 来 ！","Tāmen shuō: Yílù píng'ān! Huānyíng nǐ zài lái!","Ils disent : « Bon voyage ! Reviens quand tu veux ! »"],["我 说 ： 谢谢 你们 ， 我 一定 会 再 来 的 ！","Wǒ shuō: Xièxie nǐmen, wǒ yídìng huì zài lái de!","Je réponds : « Merci, je reviendrai, c'est sûr ! »"]],q:[["Depuis combien de temps est-il en Chine ?",["Un mois","Trois mois","Un an"],1],["Qui l'accompagne à l'aéroport ?",["Personne","Ses amis chinois","Son professeur"],1]]}
];
