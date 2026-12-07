/**
 * data.js - 全站电影数据源（单一数据来源）
 * 说明：列表页、排行榜、详情页、收藏页统一从这里取数据，避免多处维护
 * 字段：id 唯一编号 / genreKey 用于筛选 / regionKey 用于筛选 / hot 热度值
 */
const MOVIE_DATA = [  // 全站唯一的影片数据源
    {  // 一部影片的资料开始
        id: 1,  // 影片编号，详情页 URL 里的 id
        title: '沙丘2',  // 片名
        year: 2024,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.0,  // 评分，10 分制
        hot: 98,  // 热度值，0-100，榜单排序用
        desc: '保罗·厄崔迪与契妮和弗雷曼人联手，踏上向毁灭他家族的阴谋者复仇的征程。在面对爱与命运的抉择时，他必须在已知宇宙中最吸引他的未来之间做出选择。',  // 一句话剧情简介
        director: '丹尼斯·维伦纽瓦',  // 导演
        actors: '提莫西·查拉梅 / 赞达亚 / 丽贝卡·弗格森',  // 主演
        poster: 'images/dune2.jpg',  // 海报图片路径
        thumbs: ['images/dune2_thumb1.jpg', 'images/dune2_thumb2.jpg', 'images/dune2_thumb3.jpg', 'images/dune2_thumb4.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '影迷小王', time: '2024-03-15', score: 9.5, content: '视觉效果太震撼了！IMAX厅看沙丘2简直是享受，每一帧都是壁纸。配乐也非常棒，汉斯·季默永远不会让人失望。' },  // 一条影评：作者、日期、分数、正文
            { user: '李影评', time: '2024-03-10', score: 8.5, content: '比第一部节奏更快，剧情更紧凑。不过片长有点长，后半段稍微有点拖沓。总体来说是一部优秀的科幻大片。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 2,  // 影片编号，详情页 URL 里的 id
        title: '年会不能停！',  // 片名
        year: 2023,  // 上映年份
        genre: '喜剧 / 剧情',  // 类型（页面展示用）
        genreKey: 'comedy',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 8.5,  // 评分，10 分制
        hot: 95,  // 热度值，0-100，榜单排序用
        desc: '工厂钳工潘自强被错调到总部，一路乌龙笑料百出。在大公司里，他用最朴素的职场哲学，戳中了所有打工人的痛点。',  // 一句话剧情简介
        director: '董润年',  // 导演
        actors: '大鹏 / 白客 / 庄达菲 / 王迅',  // 主演
        poster: 'images/nianhui.jpg',  // 海报图片路径
        thumbs: ['images/nianhui.jpg', 'images/nianhui.jpg', 'images/nianhui.jpg', 'images/nianhui.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '打工人小李', time: '2023-12-30', score: 9.0, content: '笑到肚子疼！每个梗都精准踩在打工人的痛点上，年会那段简直是我的真实写照。' },  // 一条影评：作者、日期、分数、正文
            { user: '喜剧爱好者', time: '2023-12-28', score: 8.0, content: '大鹏和白客的化学反应太好了。虽然有些桥段比较夸张，但整体非常解压，适合年底看。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 3,  // 影片编号，详情页 URL 里的 id
        title: '你想活出怎样的人生',  // 片名
        year: 2023,  // 上映年份
        genre: '动画 / 奇幻',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '日本',  // 地区（页面展示用）
        regionKey: 'japan',  // 地区标识（筛选用）
        score: 8.8,  // 评分，10 分制
        hot: 92,  // 热度值，0-100，榜单排序用
        desc: '宫崎骏封笔之作。少年真人在母亲去世后，跟随一只会说话的苍鹭，进入了一个神秘的奇幻世界，在那里他学会了如何面对失去与成长。',  // 一句话剧情简介
        director: '宫崎骏',  // 导演
        actors: '山崎贤人 / 菅田将晖 / 柴崎幸',  // 主演
        poster: 'images/ghibli.jpg',  // 海报图片路径
        thumbs: ['images/ghibli.jpg', 'images/ghibli.jpg', 'images/ghibli.jpg', 'images/ghibli.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '吉卜力铁粉', time: '2023-11-20', score: 9.0, content: '宫崎骏用一生的经验在讲一个关于成长的故事。看完后心里久久不能平静，这是一封写给所有年轻人的信。' },  // 一条影评：作者、日期、分数、正文
            { user: '动画迷', time: '2023-11-18', score: 8.0, content: '画面依旧美得不像话。虽然剧情不如前作那么紧凑，但那种温暖治愈的感觉回来了。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 4,  // 影片编号，详情页 URL 里的 id
        title: '奥本海默',  // 片名
        year: 2023,  // 上映年份
        genre: '剧情 / 传记',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.9,  // 评分，10 分制
        hot: 90,  // 热度值，0-100，榜单排序用
        desc: '原子弹之父罗伯特·奥本海默的传记史诗。从他参与曼哈顿计划，到成功引爆第一颗原子弹，再到战后因政治立场而遭受审判的故事。',  // 一句话剧情简介
        director: '克里斯托弗·诺兰',  // 导演
        actors: '基里安·墨菲 / 艾米莉·布朗特 / 小罗伯特·唐尼',  // 主演
        poster: 'images/oppenheimer.jpg',  // 海报图片路径
        thumbs: ['images/oppenheimer.jpg', 'images/oppenheimer.jpg', 'images/oppenheimer.jpg', 'images/oppenheimer.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '诺兰粉丝', time: '2023-08-30', score: 9.5, content: '基里安·墨菲的表演太精彩了！诺兰用三小时的黑白画面，拍出了人类历史上最沉重的一个瞬间。' },  // 一条影评：作者、日期、分数、正文
            { user: '历史爱好者', time: '2023-08-25', score: 8.5, content: '不仅仅是传记片，更是一个关于科学与伦理的深刻思考。看完后让人反思很久。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 5,  // 影片编号，详情页 URL 里的 id
        title: '流浪地球2',  // 片名
        year: 2023,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 8.3,  // 评分，10 分制
        hot: 88,  // 热度值，0-100，榜单排序用
        desc: '太阳即将毁灭，人类开启流浪地球计划，带着地球一起寻找新的家园。这是前传故事，讲述了移山计划的诞生与第一次危机。',  // 一句话剧情简介
        director: '郭帆',  // 导演
        actors: '吴京 / 刘德华 / 李雪健',  // 主演
        poster: 'images/wandering2.jpg',  // 海报图片路径
        thumbs: ['images/wandering2.jpg', 'images/wandering2.jpg', 'images/wandering2.jpg', 'images/wandering2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '科幻迷', time: '2023-01-30', score: 9.0, content: '中国科幻的里程碑！太空电梯那段太震撼了，完全是好莱坞级别的制作水准。' },  // 一条影评：作者、日期、分数、正文
            { user: '国产片支持者', time: '2023-01-28', score: 8.0, content: '比第一部格局更大，世界观更完整。刘德华的那条线特别感人，数字生命的设定很有思考深度。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 6,  // 影片编号，详情页 URL 里的 id
        title: '封神第一部',  // 片名
        year: 2023,  // 上映年份
        genre: '动作 / 神话',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 7.9,  // 评分，10 分制
        hot: 85,  // 热度值，0-100，榜单排序用
        desc: '殷商末年，纣王殷寿与姬发之间的权力博弈。轩辕坟三妖被释放，天下大乱，一场关于命运与抉择的神话史诗就此展开。',  // 一句话剧情简介
        director: '乌尔善',  // 导演
        actors: '费翔 / 李雪健 / 黄渤 / 于适',  // 主演
        poster: 'images/fengshen.jpg',  // 海报图片路径
        thumbs: ['images/fengshen.jpg', 'images/fengshen.jpg', 'images/fengshen.jpg', 'images/fengshen.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '神话迷', time: '2023-07-25', score: 8.5, content: '终于有一部真正的中国神话大片了！费翔的纣王太有气场了，质子团的戏份也很精彩。' },  // 一条影评：作者、日期、分数、正文
            { user: '电影爱好者', time: '2023-07-22', score: 7.5, content: '视觉效果很棒，服装道具都很用心。就是剧情有点散，为了后面两部铺垫太多了。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 7,  // 影片编号，详情页 URL 里的 id
        title: '蜘蛛侠：纵横宇宙',  // 片名
        year: 2023,  // 上映年份
        genre: '动画 / 超级英雄',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.6,  // 评分，10 分制
        hot: 82,  // 热度值，0-100，榜单排序用
        desc: '小黑蛛迈尔斯穿越多元宇宙，遇到了蜘蛛侠2099领导的蜘蛛军团。当所有蜘蛛侠都认为他应该被阻止时，他必须选择自己的命运。',  // 一句话剧情简介
        director: '乔伊姆·多斯·桑托斯',  // 导演
        actors: '沙梅克·摩尔 / 海莉·斯坦菲尔德 / 奥斯卡·伊萨克',  // 主演
        poster: 'images/spiderman.jpg',  // 海报图片路径
        thumbs: ['images/spiderman.jpg', 'images/spiderman.jpg', 'images/spiderman.jpg', 'images/spiderman.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '动画迷', time: '2023-06-15', score: 9.5, content: '动画艺术的巅峰！每一页都像是不同风格的漫画拼在一起，视觉冲击力太强了。' },  // 一条影评：作者、日期、分数、正文
            { user: '漫威粉', time: '2023-06-10', score: 8.5, content: '故事非常震撼，结尾停在最关键的地方太让人难受了。已经迫不及待想看续集了。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 8,  // 影片编号，详情页 URL 里的 id
        title: '消失的她',  // 片名
        year: 2023,  // 上映年份
        genre: '悬疑 / 犯罪',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 7.5,  // 评分，10 分制
        hot: 78,  // 热度值，0-100，榜单排序用
        desc: '何非的妻子在结婚周年旅行中突然失踪，就在他快要崩溃时，一个陌生女人突然出现，自称是他的妻子。一场关于真相与谎言的悬疑大戏就此展开。',  // 一句话剧情简介
        director: '崔睿 / 刘翔',  // 导演
        actors: '朱一龙 / 倪妮 / 文咏珊',  // 主演
        poster: 'images/losther.jpg',  // 海报图片路径
        thumbs: ['images/losther.jpg', 'images/losther.jpg', 'images/losther.jpg', 'images/losther.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '悬疑片迷', time: '2023-06-25', score: 8.0, content: '反转太精彩了！最后二十分钟完全没想到，朱一龙的演技真的炸裂。' },  // 一条影评：作者、日期、分数、正文
            { user: '普通观众', time: '2023-06-20', score: 7.0, content: '前面铺垫有点长，但是后劲很大。看完后和朋友讨论了一晚上。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 9,  // 影片编号，详情页 URL 里的 id
        title: '毒液3：最后一舞',  // 片名
        year: 2024,  // 上映年份
        genre: '科幻 / 动作',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.8,  // 评分，10 分制
        hot: 80,  // 热度值，0-100，榜单排序用
        desc: '毒液与埃迪的最终章。当他们成为全宇宙的通缉犯，面对来自共生体星球的追杀，这对最佳搭档必须做出最后的抉择。',  // 一句话剧情简介
        director: '凯莉·马塞尔',  // 导演
        actors: '汤姆·哈迪 / 切瓦特·埃加福特',  // 主演
        poster: 'images/venom3.jpg',  // 海报图片路径
        thumbs: ['images/venom3.jpg', 'images/venom3.jpg', 'images/venom3.jpg', 'images/venom3.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '漫威粉', time: '2024-10-25', score: 8.0, content: '毒液系列的完结篇，情感很到位。最后那段看哭了，汤老师和毒液的化学反应太好了。' },  // 一条影评：作者、日期、分数、正文
            { user: '动作片爱好者', time: '2024-10-22', score: 7.5, content: '打斗场面很精彩，毒液附身万物的设定很有意思。就是剧情稍微有点单薄。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 10,  // 影片编号，详情页 URL 里的 id
        title: '铃芽之旅',  // 片名
        year: 2022,  // 上映年份
        genre: '动画 / 奇幻',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '日本',  // 地区（页面展示用）
        regionKey: 'japan',  // 地区标识（筛选用）
        score: 7.9,  // 评分，10 分制
        hot: 75,  // 热度值，0-100，榜单排序用
        desc: '17岁少女铃芽遇到了四处旅行的闭门师草太，两人一起踏上关闭灾难之门的旅途。这是新海诚灾难三部曲的完结篇。',  // 一句话剧情简介
        director: '新海诚',  // 导演
        actors: '原菜乃华 / 松村北斗 / 深津绘里',  // 主演
        poster: 'images/suzume.jpg',  // 海报图片路径
        thumbs: ['images/suzume.jpg', 'images/suzume.jpg', 'images/suzume.jpg', 'images/suzume.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '新海诚粉丝', time: '2023-03-25', score: 8.5, content: '画面依旧美得像壁纸。椅铃芽的设定太可爱了，公路片的形式也很新鲜。' },  // 一条影评：作者、日期、分数、正文
            { user: '动画爱好者', time: '2023-03-22', score: 7.5, content: '比《天气之子》更好看，关于311地震的隐喻很深刻。就是男主的戏份稍微少了点。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 11,  // 影片编号，详情页 URL 里的 id
        title: '满江红',  // 片名
        year: 2023,  // 上映年份
        genre: '剧情 / 悬疑',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 7.0,  // 评分，10 分制
        hot: 72,  // 热度值，0-100，榜单排序用
        desc: '南宋绍兴年间，宰相秦桧率亲兵驻扎驿馆。多位小兵与幕僚卷入一场命案，一夜之间，一场关于忠义与家国的博弈展开。',  // 一句话剧情简介
        director: '张艺谋',  // 导演
        actors: '沈腾 / 易烊千玺 / 张译 / 雷佳音',  // 主演
        poster: 'images/manjianghong.jpg',  // 海报图片路径
        thumbs: ['images/manjianghong.jpg', 'images/manjianghong.jpg', 'images/manjianghong.jpg', 'images/manjianghong.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '张导粉丝', time: '2023-01-28', score: 7.5, content: '悬疑反转做得很好，最后全军复诵满江红那段太燃了。雷佳音的秦桧演得真好。' },  // 一条影评：作者、日期、分数、正文
            { user: '普通观众', time: '2023-01-25', score: 6.5, content: '前半段挺精彩的，就是后面有点刻意。不过作为春节档电影，娱乐性够了。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 12,  // 影片编号，详情页 URL 里的 id
        title: '阿凡达：水之道',  // 片名
        year: 2022,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.8,  // 评分，10 分制
        hot: 70,  // 热度值，0-100，榜单排序用
        desc: '杰克·萨利与奈蒂莉组建了家庭，当人类再次入侵潘多拉星球，他们带着家人逃离到海洋部落，寻求新的庇护。',  // 一句话剧情简介
        director: '詹姆斯·卡梅隆',  // 导演
        actors: '萨姆·沃辛顿 / 佐伊·索尔达娜 / 西格妮·韦弗',  // 主演
        poster: 'images/avatar2.jpg',  // 海报图片路径
        thumbs: ['images/avatar2.jpg', 'images/avatar2.jpg', 'images/avatar2.jpg', 'images/avatar2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '卡梅隆粉丝', time: '2022-12-20', score: 8.5, content: '卡神永远不会让人失望！水下的画面简直是奇迹，三小时完全不觉得长。' },  // 一条影评：作者、日期、分数、正文
            { user: '科幻迷', time: '2022-12-18', score: 7.5, content: '视觉效果无敌，就是剧情稍微有点简单。不过在IMAX厅看就是值回票价。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 13,  // 影片编号，详情页 URL 里的 id
        title: '阅后即焚',  // 片名
        year: 2024,  // 上映年份
        genre: '动作 / 犯罪',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.9,  // 评分，10 分制
        hot: 76,  // 热度值，0-100，榜单排序用
        desc: 'CIA分析师的加密磁盘意外丢失，健身房员工误以为是惊天机密，一场荒诞的勒索与追逐就此展开。科恩兄弟的黑色喜剧。',  // 一句话剧情简介
        director: '科恩兄弟',  // 导演
        actors: '布拉德·皮特 / 乔治·克鲁尼 / 弗朗西斯·麦克多蒙德',  // 主演
        poster: 'images/yuehou.jpg',  // 海报图片路径
        thumbs: ['images/yuehou.jpg', 'images/yuehou.jpg', 'images/yuehou.jpg', 'images/yuehou.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '黑色喜剧迷', time: '2024-01-15', score: 8.0, content: '科恩兄弟的味道太正了！每个人都是混蛋，却让人笑得停不下来。' },  // 一条影评：作者、日期、分数、正文
            { user: '影迷', time: '2024-01-10', score: 7.5, content: '全明星阵容，每个角色都很出彩。就是节奏稍微有点慢，需要耐心看。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 14,  // 影片编号，详情页 URL 里的 id
        title: '角斗士2',  // 片名
        year: 2024,  // 上映年份
        genre: '动作 / 历史',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.6,  // 评分，10 分制
        hot: 74,  // 热度值，0-100，榜单排序用
        desc: '时隔24年，雷德利·斯科特再执导筒。年轻的卢修斯在罗马角斗场中，为了自由与荣耀而战，续写古罗马的史诗传奇。',  // 一句话剧情简介
        director: '雷德利·斯科特',  // 导演
        actors: '保罗·麦斯卡 / 佩德罗·帕斯卡 / 丹泽尔·华盛顿',  // 主演
        poster: 'images/gladiator2.jpg',  // 海报图片路径
        thumbs: ['images/gladiator2.jpg', 'images/gladiator2.jpg', 'images/gladiator2.jpg', 'images/gladiator2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '史诗片爱好者', time: '2024-11-25', score: 8.0, content: '角斗场的场面太震撼了！雷德利·斯科特还是那个拍史诗的大师。丹泽尔·华盛顿的反派太出彩了。' },  // 一条影评：作者、日期、分数、正文
            { user: '经典续作粉丝', time: '2024-11-22', score: 7.0, content: '比第一部稍微差点意思，但是作为续集已经很不错了。视觉效果拉满。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 15,  // 影片编号，详情页 URL 里的 id
        title: '海洋奇缘2',  // 片名
        year: 2024,  // 上映年份
        genre: '动画 / 冒险',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.7,  // 评分，10 分制
        hot: 71,  // 热度值，0-100，榜单排序用
        desc: '莫阿娜再次踏上航海之旅，这次她要穿越南太平洋的远海，寻找更多失落的岛屿，与毛伊一起展开全新的冒险。',  // 一句话剧情简介
        director: '大卫·G·德里耶',  // 导演
        actors: '奥丽伊·卡瓦洛 / 道恩·强森',  // 主演
        poster: 'images/moana2.jpg',  // 海报图片路径
        thumbs: ['images/moana2.jpg', 'images/moana2.jpg', 'images/moana2.jpg', 'images/moana2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '迪士尼动画粉', time: '2024-11-28', score: 8.0, content: '音乐很好听，画面美得像波利尼西亚的明信片。毛伊还是那么搞笑。' },  // 一条影评：作者、日期、分数、正文
            { user: '动画电影爱好者', time: '2024-11-25', score: 7.5, content: '比第一部稍微差点惊喜，但是整体依旧很好看。适合全家一起看。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 16,  // 影片编号，详情页 URL 里的 id
        title: '哪吒之魔童闹海',  // 片名
        year: 2025,  // 上映年份
        genre: '动画 / 神话',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 8.4,  // 评分，10 分制
        hot: 96,  // 热度值，0-100，榜单排序用
        desc: '哪吒2来了！魔童转世的哪吒，这次要面对更大的挑战。当天劫降临，他必须与敖丙一起，逆天改命。',  // 一句话剧情简介
        director: '饺子',  // 导演
        actors: '吕艳婷 / 囧森瑟夫 / 瀚墨',  // 主演
        poster: 'images/nezha2.jpg',  // 海报图片路径
        thumbs: ['images/nezha2.jpg', 'images/nezha2.jpg', 'images/nezha2.jpg', 'images/nezha2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '国漫支持者', time: '2025-02-01', score: 9.0, content: '国漫巅峰！比第一部格局更大，特效更炸。饺子导演太懂观众了。' },  // 一条影评：作者、日期、分数、正文
            { user: '动画迷', time: '2025-01-28', score: 8.0, content: '剧情很燃，哪吒的成长线很感人。就是中间稍微有点拖沓，总体值得看。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 17,  // 影片编号，详情页 URL 里的 id
        title: '蜘蛛侠：超越宇宙',  // 片名
        year: 2025,  // 上映年份
        genre: '动画 / 超级英雄',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.7,  // 评分，10 分制
        hot: 89,  // 热度值，0-100，榜单排序用
        desc: '纵横宇宙的续集，小黑蛛迈尔斯的最终决战。多元宇宙的命运悬于一线，蜘蛛侠们必须联手对抗最终的威胁。',  // 一句话剧情简介
        director: '华金·多斯·桑托斯',  // 导演
        actors: '沙梅克·摩尔 / 海莉·斯坦菲尔德',  // 主演
        poster: 'images/spiderverse2.jpg',  // 海报图片路径
        thumbs: ['images/spiderverse2.jpg', 'images/spiderverse2.jpg', 'images/spiderverse2.jpg', 'images/spiderverse2.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '动画艺术爱好者', time: '2025-01-20', score: 9.0, content: '前作的视觉风格已经够疯狂了，续集直接升级到新高度。每一帧都是艺术品。' },  // 一条影评：作者、日期、分数、正文
            { user: '漫威粉', time: '2025-01-15', score: 8.0, content: '故事终于完结了，情感很到位。就是等了太久，期待值拉满后稍微有点落差。' }  // 一条影评：作者、日期、分数、正文
        ]
    },  // 这部影片的资料结束
    {  // 一部影片的资料开始
        id: 18,  // 影片编号，详情页 URL 里的 id
        title: '阿凡达3：火与烬',  // 片名
        year: 2025,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.1,  // 评分，10 分制
        hot: 93,  // 热度值，0-100，榜单排序用
        desc: '潘多拉星球的新章节。杰克一家遇到了新的纳威部落——灰烬族，他们生活在火山地带，与海洋部落截然不同。',  // 一句话剧情简介
        director: '詹姆斯·卡梅隆',  // 导演
        actors: '萨姆·沃辛顿 / 佐伊·索尔达娜 / 西格妮·韦弗',  // 主演
        poster: 'images/avatar3.jpg',  // 海报图片路径
        thumbs: ['images/avatar3.jpg', 'images/avatar3.jpg', 'images/avatar3.jpg', 'images/avatar3.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '卡神粉丝', time: '2025-12-20', score: 8.5, content: '卡梅隆又一次重新定义了视觉特效！火山部落的设定太新鲜了，潘多拉的世界又扩大了。' },  // 一条影评：作者、日期、分数、正文
            { user: '科幻迷', time: '2025-12-18', score: 7.5, content: '画面依旧无敌，就是剧情还是有点简单。不过在IMAX看就是享受。' }  // 一条影评：作者、日期、分数、正文
        ]                                     // 该影片的影评结束
    },                                        // 这部影片的资料结束
    {
        id: 19,  // 影片编号，详情页 URL 里的 id
        title: '星际穿越',  // 片名
        year: 2014,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.4,  // 评分，10 分制
        hot: 97,  // 热度值，0-100，榜单排序用
        desc: '地球资源枯竭，前 NASA 飞行员库珀穿越虫洞寻找人类新家园，父女之间被拉长的时间差成了最残忍的代价。',  // 一句话剧情简介
        director: '克里斯托弗·诺兰',  // 导演
        actors: '马修·麦康纳 / 安妮·海瑟薇 / 杰西卡·查斯坦',  // 主演
        poster: 'images/interstellar.jpg',  // 海报图片路径
        thumbs: ['images/interstellar.jpg', 'images/interstellar.jpg', 'images/interstellar.jpg', 'images/interstellar.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '硬科幻爱好者', time: '2023-11-08', score: 9.5, content: '五维空间里那排书架，是我看过最浪漫的父女对话。汉斯·季默的管风琴一响，鸡皮疙瘩就起来了。' },  // 一条影评
            { user: '天文迷', time: '2023-09-14', score: 9.0, content: '黑洞视效按真实方程算过，光这一点就够吹一辈子。缺点是后段煽情略多，但瑕不掩瑜。' }  // 一条影评
        ]
    },
    {
        id: 20,  // 影片编号，详情页 URL 里的 id
        title: '盗梦空间',  // 片名
        year: 2010,  // 上映年份
        genre: '科幻 / 悬疑',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.4,  // 评分，10 分制
        hot: 94,  // 热度值，0-100，榜单排序用
        desc: '造梦师柯布带队潜入他人梦境植入意念，一层梦中梦里还有一层，他必须面对自己最深的心结才能回家。',  // 一句话剧情简介
        director: '克里斯托弗·诺兰',  // 导演
        actors: '莱昂纳多·迪卡普里奥 / 约瑟夫·高登-莱维特 / 艾伦·佩吉',  // 主演
        poster: 'images/inception.jpg',  // 海报图片路径
        thumbs: ['images/inception.jpg', 'images/inception.jpg', 'images/inception.jpg', 'images/inception.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '烧脑片爱好者', time: '2023-10-02', score: 9.5, content: '第三层梦境、失重走廊、坍塌的城市，诺兰把物理规则玩成了叙事工具。结尾的陀螺至今没停。' },  // 一条影评
            { user: '二刷党', time: '2023-08-19', score: 9.0, content: '第一次看追剧情，第二次看才发现每个配角都有自己的执念。层次太多，值得反复看。' }  // 一条影评
        ]
    },
    {
        id: 21,  // 影片编号，详情页 URL 里的 id
        title: '蝙蝠侠：黑暗骑士',  // 片名
        year: 2008,  // 上映年份
        genre: '动作 / 犯罪',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.2,  // 评分，10 分制
        hot: 88,  // 热度值，0-100，榜单排序用
        desc: '小丑用一场场精心设计的疯狂游戏，逼哥谭在秩序与混乱之间做出选择，也逼蝙蝠侠直面自己的底线。',  // 一句话剧情简介
        director: '克里斯托弗·诺兰',  // 导演
        actors: '克里斯蒂安·贝尔 / 希斯·莱杰 / 阿伦·艾克哈特',  // 主演
        poster: 'images/darkknight.jpg',  // 海报图片路径
        thumbs: ['images/darkknight.jpg', 'images/darkknight.jpg', 'images/darkknight.jpg', 'images/darkknight.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '超级英雄片老观众', time: '2023-07-11', score: 9.5, content: '希斯·莱杰的小丑不是反派，是一整套价值观。审问室那场戏，全场没有人赢。' },  // 一条影评
            { user: '港片迷阿强', time: '2023-05-30', score: 9.0, content: '动作片的外壳，犯罪片的骨。两艘渡轮的道德实验，放在今天看依然锋利。' }  // 一条影评
        ]
    },
    {
        id: 22,  // 影片编号，详情页 URL 里的 id
        title: '肖申克的救赎',  // 片名
        year: 1994,  // 上映年份
        genre: '剧情 / 犯罪',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.7,  // 评分，10 分制
        hot: 91,  // 热度值，0-100，榜单排序用
        desc: '蒙冤入狱的银行家安迪用二十年时间凿出一条隧道，也把希望留给了同监的老友瑞德。',  // 一句话剧情简介
        director: '弗兰克·德拉邦特',  // 导演
        actors: '蒂姆·罗宾斯 / 摩根·弗里曼',  // 主演
        poster: 'images/shawshank.jpg',  // 海报图片路径
        thumbs: ['images/shawshank.jpg', 'images/shawshank.jpg', 'images/shawshank.jpg', 'images/shawshank.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '老片重看', time: '2023-12-02', score: 10.0, content: '雨中张开双臂那一幕，看了十几遍还是会起鸡皮疙瘩。希望是好事，也许是人间至善。' },  // 一条影评
            { user: '影迷小周', time: '2023-10-21', score: 9.5, content: '没有爱情线，没有大场面，两个男人在监狱里聊了二十年，却比大多数大片都好看。' }  // 一条影评
        ]
    },
    {
        id: 23,  // 影片编号，详情页 URL 里的 id
        title: '阿甘正传',  // 片名
        year: 1994,  // 上映年份
        genre: '剧情 / 爱情',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.5,  // 评分，10 分制
        hot: 86,  // 热度值，0-100，榜单排序用
        desc: '智商不高的阿甘用一双跑不完的腿，穿过美国半个世纪的历史，也穿过对珍妮一生的思念。',  // 一句话剧情简介
        director: '罗伯特·泽米吉斯',  // 导演
        actors: '汤姆·汉克斯 / 罗宾·怀特',  // 主演
        poster: 'images/forrestgump.jpg',  // 海报图片路径
        thumbs: ['images/forrestgump.jpg', 'images/forrestgump.jpg', 'images/forrestgump.jpg', 'images/forrestgump.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '人生片单收藏者', time: '2023-11-19', score: 9.5, content: '妈妈说生活就像一盒巧克力。二十岁看是鸡汤，三十岁看是命。' },  // 一条影评
            { user: '汤姆汉克斯影迷', time: '2023-09-08', score: 9.0, content: '把美国现代史串成一个傻子的一生，这构思本身就赢了。长椅上讲故事的节奏舒服得像午后。' }  // 一条影评
        ]
    },
    {
        id: 24,  // 影片编号，详情页 URL 里的 id
        title: '千与千寻',  // 片名
        year: 2001,  // 上映年份
        genre: '动画 / 奇幻',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '日本',  // 地区（页面展示用）
        regionKey: 'japan',  // 地区标识（筛选用）
        score: 9.4,  // 评分，10 分制
        hot: 95,  // 热度值，0-100，榜单排序用
        desc: '少女千寻误入神灵世界，父母变成了猪，她只能在汤屋打工，用名字换取回家的路。',  // 一句话剧情简介
        director: '宫崎骏',  // 导演
        actors: '柊瑠美 / 入野自由 / 夏木真理',  // 主演
        poster: 'images/spiritedaway.jpg',  // 海报图片路径
        thumbs: ['images/spiritedaway.jpg', 'images/spiritedaway.jpg', 'images/spiritedaway.jpg', 'images/spiritedaway.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '吉卜力常客', time: '2023-12-10', score: 9.5, content: '海上电车那一段，一句话都没有，却把孤独和告别全说完了。每隔几年重看一次都有新感受。' },  // 一条影评
            { user: '动画系学生', time: '2023-06-27', score: 9.0, content: '汤屋就是社会的缩影，名字被夺走就等于失去自我。给孩子看是童话，给大人看是寓言。' }  // 一条影评
        ]
    },
    {
        id: 25,  // 影片编号，详情页 URL 里的 id
        title: '你的名字。',  // 片名
        year: 2016,  // 上映年份
        genre: '动画 / 爱情',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '日本',  // 地区（页面展示用）
        regionKey: 'japan',  // 地区标识（筛选用）
        score: 8.5,  // 评分，10 分制
        hot: 87,  // 热度值，0-100，榜单排序用
        desc: '东京少年与乡下少女在梦中交换身体，直到彗星划过夜空，他们才发现彼此隔着三年时间。',  // 一句话剧情简介
        director: '新海诚',  // 导演
        actors: '神木隆之介 / 上白石萌音',  // 主演
        poster: 'images/yourname.jpg',  // 海报图片路径
        thumbs: ['images/yourname.jpg', 'images/yourname.jpg', 'images/yourname.jpg', 'images/yourname.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '新海诚老粉', time: '2023-10-15', score: 9.0, content: '黄昏之时那一段，光影和情绪一起塌下来。RADWIMPS 的前奏一响就知道要哭了。' },  // 一条影评
            { user: '电影院常客', time: '2023-07-04', score: 8.0, content: '画面美到每一帧都能当壁纸，剧情稍显薄，但情绪给得很足，值回票价。' }  // 一条影评
        ]
    },
    {
        id: 26,  // 影片编号，详情页 URL 里的 id
        title: '疯狂动物城',  // 片名
        year: 2016,  // 上映年份
        genre: '动画 / 喜剧',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 9.2,  // 评分，10 分制
        hot: 90,  // 热度值，0-100，榜单排序用
        desc: '兔子警官与狐狸骗子被迫联手查案，在动物城里拆穿了偏见筑起的高墙。',  // 一句话剧情简介
        director: '拜伦·霍华德 / 瑞奇·摩尔',  // 导演
        actors: '金妮弗·古德温 / 杰森·贝特曼',  // 主演
        poster: 'images/zootopia.jpg',  // 海报图片路径
        thumbs: ['images/zootopia.jpg', 'images/zootopia.jpg', 'images/zootopia.jpg', 'images/zootopia.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '带娃观影团', time: '2023-11-30', score: 9.0, content: '孩子看动物，大人看偏见。树懒办事那段笑到不行，节奏把控太成熟了。' },  // 一条影评
            { user: '动画编剧', time: '2023-08-06', score: 9.5, content: '把社会议题装进一部合家欢动画里，还不说教，这平衡感值得写进教材。' }  // 一条影评
        ]
    },
    {
        id: 27,  // 影片编号，详情页 URL 里的 id
        title: '我不是药神',  // 片名
        year: 2018,  // 上映年份
        genre: '剧情 / 现实',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 9.0,  // 评分，10 分制
        hot: 93,  // 热度值，0-100，榜单排序用
        desc: '保健品店老板从印度带回廉价仿制药，救了一群人，也把自己推到法与情的夹缝里。',  // 一句话剧情简介
        director: '文牧野',  // 导演
        actors: '徐峥 / 王传君 / 谭卓 / 章宇',  // 主演
        poster: 'images/dving.jpg',  // 海报图片路径
        thumbs: ['images/dving.jpg', 'images/dving.jpg', 'images/dving.jpg', 'images/dving.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '现实题材爱好者', time: '2023-12-14', score: 9.5, content: '程勇在法庭上说“他们只是想活着”，那一刻整部片子的重量都压上来了。王传君演得太好。' },  // 一条影评
            { user: '普通观众老刘', time: '2023-09-03', score: 8.5, content: '前半段有点喜剧味，后半段直接沉下去。国产片能这么拍，是进步。' }  // 一条影评
        ]
    },
    {
        id: 28,  // 影片编号，详情页 URL 里的 id
        title: '让子弹飞',  // 片名
        year: 2010,  // 上映年份
        genre: '喜剧 / 动作',  // 类型（页面展示用）
        genreKey: 'comedy',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 9.0,  // 评分，10 分制
        hot: 89,  // 热度值，0-100，榜单排序用
        desc: '土匪张麻子冒充县长进了鹅城，与地头蛇黄四郎斗智斗勇，站着的和跪着的都得有个说法。',  // 一句话剧情简介
        director: '姜文',  // 导演
        actors: '姜文 / 葛优 / 周润发 / 刘嘉玲',  // 主演
        poster: 'images/bullets.jpg',  // 海报图片路径
        thumbs: ['images/bullets.jpg', 'images/bullets.jpg', 'images/bullets.jpg', 'images/bullets.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '台词控', time: '2023-10-28', score: 9.5, content: '“让子弹飞一会儿”这句能用到任何场合。全片对话密度高得像在打乒乓球。' },  // 一条影评
            { user: '姜文影迷', time: '2023-05-16', score: 9.0, content: '表面是土匪斗恶霸，里子全是隐喻。十年过去，可解读的空间反而更大了。' }  // 一条影评
        ]
    },
    {
        id: 29,  // 影片编号，详情页 URL 里的 id
        title: '夏洛特烦恼',  // 片名
        year: 2015,  // 上映年份
        genre: '喜剧 / 爱情',  // 类型（页面展示用）
        genreKey: 'comedy',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 7.8,  // 评分，10 分制
        hot: 84,  // 热度值，0-100，榜单排序用
        desc: '中年失意的夏洛在婚礼上醉倒，一觉回到高中，重活一遍才发现最珍贵的早就握在手里。',  // 一句话剧情简介
        director: '闫非 / 彭大魔',  // 导演
        actors: '沈腾 / 马丽 / 尹正',  // 主演
        poster: 'images/goodbye.jpg',  // 海报图片路径
        thumbs: ['images/goodbye.jpg', 'images/goodbye.jpg', 'images/goodbye.jpg', 'images/goodbye.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '开心麻花观众', time: '2023-11-04', score: 8.0, content: '“一剪梅”一响就忍不住笑。喜剧的外壳，讲的其实是“得不到的才是最好的”这个老道理。' },  // 一条影评
            { user: '喜剧片爱好者', time: '2023-06-12', score: 7.5, content: '包袱密度够，舞台感有点重。作为解压片完全合格，别带脑子看就行。' }  // 一条影评
        ]
    },
    {
        id: 30,  // 影片编号，详情页 URL 里的 id
        title: '唐人街探案',  // 片名
        year: 2015,  // 上映年份
        genre: '喜剧 / 悬疑',  // 类型（页面展示用）
        genreKey: 'comedy',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 7.2,  // 评分，10 分制
        hot: 80,  // 热度值，0-100，榜单排序用
        desc: '曼谷唐人街一桩密室凶案，把吊儿郎当的唐仁和说话结巴的少年秦风绑成了一对搭档。',  // 一句话剧情简介
        director: '陈思诚',  // 导演
        actors: '王宝强 / 刘昊然 / 佟丽娅',  // 主演
        poster: 'images/detective.jpg',  // 海报图片路径
        thumbs: ['images/detective.jpg', 'images/detective.jpg', 'images/detective.jpg', 'images/detective.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '推理迷小陈', time: '2023-10-09', score: 7.5, content: '案件本身不算复杂，胜在节奏快、笑点密。结尾那个反转给续集留了钩子。' },  // 一条影评
            { user: '春节档常客', time: '2023-04-25', score: 7.0, content: '宝强负责闹，昊然负责推，分工明确。图个热闹可以，别当本格推理看。' }  // 一条影评
        ]
    },
    {
        id: 31,  // 影片编号，详情页 URL 里的 id
        title: '复仇者联盟4：终局之战',  // 片名
        year: 2019,  // 上映年份
        genre: '动作 / 科幻',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.5,  // 评分，10 分制
        hot: 92,  // 热度值，0-100，榜单排序用
        desc: '响指之后的五年，幸存的复仇者穿越时间收集无限宝石，用一场终局之战换回一半生命。',  // 一句话剧情简介
        director: '安东尼·罗素 / 乔·罗素',  // 导演
        actors: '小罗伯特·唐尼 / 克里斯·埃文斯 / 斯嘉丽·约翰逊',  // 主演
        poster: 'images/endgame.jpg',  // 海报图片路径
        thumbs: ['images/endgame.jpg', 'images/endgame.jpg', 'images/endgame.jpg', 'images/endgame.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '漫威十年老粉', time: '2023-12-06', score: 9.0, content: '“I am Iron Man”那句出来，影院里全是抽泣声。十一年二十二部，值这一下。' },  // 一条影评
            { user: '路人观众', time: '2023-08-30', score: 7.5, content: '没追过前作会有点懵，但打斗和情感都够。三小时的体量安排得很满，不算拖。' }  // 一条影评
        ]
    },
    {
        id: 32,  // 影片编号，详情页 URL 里的 id
        title: '疾速追杀4',  // 片名
        year: 2023,  // 上映年份
        genre: '动作 / 惊悚',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.8,  // 评分，10 分制
        hot: 83,  // 热度值，0-100，榜单排序用
        desc: '约翰·威克向高桌会宣战，从纽约一路杀到巴黎，只为换回一个自由的身份。',  // 一句话剧情简介
        director: '查德·斯塔尔斯基',  // 导演
        actors: '基努·里维斯 / 甄子丹 / 比尔·斯卡斯加德',  // 主演
        poster: 'images/johnwick4.jpg',  // 海报图片路径
        thumbs: ['images/johnwick4.jpg', 'images/johnwick4.jpg', 'images/johnwick4.jpg', 'images/johnwick4.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '动作片硬核粉', time: '2023-11-22', score: 8.5, content: '楼梯滚落那场长镜头，把“实拍”两个字刻在脸上。甄子丹的盲人杀手是全场最佳。' },  // 一条影评
            { user: '普通观众', time: '2023-09-17', score: 7.0, content: '打戏一场接一场，看久了会疲劳。剧情就是给动作找理由，别指望深度。' }  // 一条影评
        ]
    },
    {
        id: 33,  // 影片编号，详情页 URL 里的 id
        title: '碟中谍7：致命清算（上）',  // 片名
        year: 2023,  // 上映年份
        genre: '动作 / 冒险',  // 类型（页面展示用）
        genreKey: 'action',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.7,  // 评分，10 分制
        hot: 81,  // 热度值，0-100，榜单排序用
        desc: '伊森·亨特争夺一把能控制全球智能系统的钥匙，火车顶上的那场戏把实拍做到了极致。',  // 一句话剧情简介
        director: '克里斯托弗·麦奎里',  // 导演
        actors: '汤姆·克鲁斯 / 海莉·阿特维尔 / 西蒙·佩吉',  // 主演
        poster: 'images/mission7.jpg',  // 海报图片路径
        thumbs: ['images/mission7.jpg', 'images/mission7.jpg', 'images/mission7.jpg', 'images/mission7.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '实拍党', time: '2023-10-11', score: 8.0, content: '六十岁的人还在跳崖骑摩托，光这份敬业就值票价。火车车厢一节节往下掉那段拍得太惊险。' },  // 一条影评
            { user: '系列老观众', time: '2023-07-28', score: 7.5, content: '上部把线索铺得太散，收尾有点突然。好在动作戏密度够，等下部吧。' }  // 一条影评
        ]
    },
    {
        id: 34,  // 影片编号，详情页 URL 里的 id
        title: '沙丘',  // 片名
        year: 2021,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 7.7,  // 评分，10 分制
        hot: 85,  // 热度值，0-100，榜单排序用
        desc: '厄崔迪家族受命接管沙漠星球厄拉科斯，少年保罗在香料与预言之间走向自己的命运。',  // 一句话剧情简介
        director: '丹尼斯·维伦纽瓦',  // 导演
        actors: '提莫西·查拉梅 / 丽贝卡·弗格森 / 张震',  // 主演
        poster: 'images/dune.jpg',  // 海报图片路径
        thumbs: ['images/dune.jpg', 'images/dune.jpg', 'images/dune.jpg', 'images/dune.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '原著党', time: '2023-12-01', score: 8.5, content: '沙虫破沙而出那一幕，等了四十年终于拍出来了。维伦纽瓦懂什么叫“宏大”。' },  // 一条影评
            { user: '普通观众', time: '2023-06-18', score: 7.0, content: '美术和配乐顶级，节奏慢得像纪录片。当序章看可以，期待爆米花会失望。' }  // 一条影评
        ]
    },
    {
        id: 35,  // 影片编号，详情页 URL 里的 id
        title: '银河护卫队3',  // 片名
        year: 2023,  // 上映年份
        genre: '科幻 / 冒险',  // 类型（页面展示用）
        genreKey: 'scifi',  // 类型标识（筛选与配色用）
        region: '美国',  // 地区（页面展示用）
        regionKey: 'hollywood',  // 地区标识（筛选用）
        score: 8.4,  // 评分，10 分制
        hot: 86,  // 热度值，0-100，榜单排序用
        desc: '火箭浣熊的过去被揭开，星爵一行人为救他闯进至高进化的实验基地，也各自完成了告别。',  // 一句话剧情简介
        director: '詹姆斯·古恩',  // 导演
        actors: '克里斯·帕拉特 / 佐伊·索尔达娜 / 布莱德利·库珀',  // 主演
        poster: 'images/gotg3.jpg',  // 海报图片路径
        thumbs: ['images/gotg3.jpg', 'images/gotg3.jpg', 'images/gotg3.jpg', 'images/gotg3.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '漫威粉', time: '2023-11-16', score: 9.0, content: '火箭的回忆线太狠了，一群改造动物冲出牢笼那段直接破防。这是三部里情感最厚的一部。' },  // 一条影评
            { user: '科幻喜剧爱好者', time: '2023-08-12', score: 8.0, content: '笑点和泪点都在线，音乐还是那么对味。虽然套路，但收得干净。' }  // 一条影评
        ]
    },
    {
        id: 36,  // 影片编号，详情页 URL 里的 id
        title: '天空之城',  // 片名
        year: 1986,  // 上映年份
        genre: '动画 / 冒险',  // 类型（页面展示用）
        genreKey: 'animation',  // 类型标识（筛选与配色用）
        region: '日本',  // 地区（页面展示用）
        regionKey: 'japan',  // 地区标识（筛选用）
        score: 9.2,  // 评分，10 分制
        hot: 78,  // 热度值，0-100，榜单排序用
        desc: '少年巴鲁与从天而降的少女希达，一起寻找传说中漂浮在云端的拉普达。',  // 一句话剧情简介
        director: '宫崎骏',  // 导演
        actors: '田中真弓 / 横泽启子 / 寺田农',  // 主演
        poster: 'images/laputa.jpg',  // 海报图片路径
        thumbs: ['images/laputa.jpg', 'images/laputa.jpg', 'images/laputa.jpg', 'images/laputa.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '吉卜力老观众', time: '2023-10-05', score: 9.5, content: '久石让那段旋律一响，眼泪就不受控制。三十多年前的动画，想象力比现在大多数片子都野。' },  // 一条影评
            { user: '动画迷小林', time: '2023-05-22', score: 9.0, content: '飞行石、机器人、空中海盗，元素堆得满满当当却不乱。宫崎骏的浪漫全在这里了。' }  // 一条影评
        ]
    },
    {
        id: 37,  // 影片编号，详情页 URL 里的 id
        title: '无间道',  // 片名
        year: 2002,  // 上映年份
        genre: '剧情 / 犯罪',  // 类型（页面展示用）
        genreKey: 'drama',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 9.3,  // 评分，10 分制
        hot: 88,  // 热度值，0-100，榜单排序用
        desc: '警察卧底黑帮，黑帮卧底警队，两个人在天台上撞见彼此，也撞见自己的结局。',  // 一句话剧情简介
        director: '刘伟强 / 麦兆辉',  // 导演
        actors: '刘德华 / 梁朝伟 / 黄秋生 / 曾志伟',  // 主演
        poster: 'images/infernal.jpg',  // 海报图片路径
        thumbs: ['images/infernal.jpg', 'images/infernal.jpg', 'images/infernal.jpg', 'images/infernal.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '港片迷', time: '2023-12-09', score: 9.5, content: '“我想做个好人”和“我是警察”，两句话把两个人的命都写完了。天台戏是影史级的。' },  // 一条影评
            { user: '编剧学习者', time: '2023-07-15', score: 9.0, content: '结构干净得像教科书，两条线交叉推进，没有一个多余镜头。' }  // 一条影评
        ]
    },
    {
        id: 38,  // 影片编号，详情页 URL 里的 id
        title: '西虹市首富',  // 片名
        year: 2018,  // 上映年份
        genre: '喜剧 / 运动',  // 类型（页面展示用）
        genreKey: 'comedy',  // 类型标识（筛选与配色用）
        region: '中国',  // 地区（页面展示用）
        regionKey: 'china',  // 地区标识（筛选用）
        score: 6.6,  // 评分，10 分制
        hot: 75,  // 热度值，0-100，榜单排序用
        desc: '门将王多鱼意外继承三百亿遗产，前提是在一个月内合法花光十个亿。',  // 一句话剧情简介
        director: '闫非 / 彭大魔',  // 导演
        actors: '沈腾 / 宋芸桦 / 张一鸣',  // 主演
        poster: 'images/richman.jpg',  // 海报图片路径
        thumbs: ['images/richman.jpg', 'images/richman.jpg', 'images/richman.jpg', 'images/richman.jpg'],  // 详情页可切换的剧照列表
        reviews: [  // 内置影评，展示用，不可删除
            { user: '喜剧片观众', time: '2023-11-12', score: 7.0, content: '“花钱”这个设定玩得挺巧，前一个小时笑点密集。后段强行升华，拉了分。' },  // 一条影评
            { user: '沈腾粉丝', time: '2023-06-03', score: 6.5, content: '当无脑喜剧看挺解压，别较真逻辑。结尾那场球赛拍得还挺燃。' }  // 一条影评
        ]
    }
];

// 类型中文名映射（筛选与展示共用）
const GENRE_NAMES = { scifi: '科幻', comedy: '喜剧', animation: '动画', action: '动作', drama: '剧情' };  // 键是筛选值，值是页面显示的中文

// 地区中文名映射
const REGION_NAMES = { china: '华语', hollywood: '欧美', japan: '日韩' };  // 键是筛选值，值是页面显示的中文

// 按 id 取电影
function getMovieById(id) {                                                   // 定义按 id 查影片的方法
    return MOVIE_DATA.find(function (m) { return m.id === Number(id); }) || null;  // 找到返回影片对象，找不到返回 null
}                                                                             // 结束方法
