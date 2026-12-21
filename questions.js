/* 计算机导论期末复习题库
 * 根据两份总复习 PPT 整理，非官方题库，仅供复习参考。
 * 如需增删题目，直接编辑本文件中的 questions 数组即可。
 */
window.QUIZ_DATA = {
  "meta": {
    "title": "计算机导论期末复习题库",
    "version": "1.0",
    "notice": "本题库根据两份总复习 PPT 整理，非官方题库，仅供复习参考。",
    "exam": {
      "single": { "count": 15, "score": 1 },
      "multiple": { "count": 5, "score": 2 },
      "judge": { "count": 11, "score": 1 },
      "comprehensive": { "count": 4, "score": 8 },
      "application": { "count": 4, "score": 8 }
    },
    "modules": [
      { "id": "ch1", "name": "第1章 计算工具与计算科学" },
      { "id": "hardware", "name": "第2、6章 硬件与系统工作原理" },
      { "id": "logic", "name": "第5章 数制、补码与逻辑运算" },
      { "id": "encoding", "name": "第5章 信息编码与数字化" },
      { "id": "programming", "name": "程序设计基础与面向对象" },
      { "id": "os", "name": "操作系统与文件管理" },
      { "id": "database", "name": "数据库系统" },
      { "id": "network", "name": "计算机网络与信息安全" },
      { "id": "thinking", "name": "计算思维与算法基础" },
      { "id": "hot", "name": "计算领域技术热点" }
    ]
  },
  "questions": [
    {
      "id": "s01",
      "type": "single",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "被称为“计算机科学理论创始人”，提出图灵机模型、图灵测试和停机问题的是（ ）。",
      "options": ["冯·诺依曼", "阿兰·图灵", "查尔斯·巴贝奇", "乔治·布尔"],
      "answer": 1,
      "explanation": "图灵提出了可计算理论、图灵机模型、图灵测试和停机问题；冯·诺依曼提出五大部件和存储程序思想。"
    },
    {
      "id": "s02",
      "type": "single",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "提出“五大部件”和“存储程序”思想的是（ ）。",
      "options": ["阿兰·图灵", "莫克利", "冯·诺依曼", "阿塔纳索夫"],
      "answer": 2,
      "explanation": "1945年冯·诺依曼在101报告中提出五大部件和存储程序思想。"
    },
    {
      "id": "s03",
      "type": "single",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "按本课程课件，第一台电子数字计算机是（ ）。",
      "options": ["ENIAC", "ABC", "EDVAC", "UNIVAC"],
      "answer": 1,
      "explanation": "ABC由阿塔纳索夫研制，采用二进制运算、电子技术实现、计算与存储分离；ENIAC是第一台通用电子计算机；按课件EDVAC是第一台实现存储程序思想的计算机。"
    },
    {
      "id": "s04",
      "type": "single",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "计算机发展的四个阶段中，基本元器件的先后顺序正确的是（ ）。",
      "options": ["电子管→晶体管→中小规模集成电路→大/超大规模集成电路", "晶体管→电子管→中小规模集成电路→大/超大规模集成电路", "电子管→中小规模集成电路→晶体管→大/超大规模集成电路", "晶体管→中小规模集成电路→电子管→大/超大规模集成电路"],
      "answer": 0,
      "explanation": "四代计算机的基本元器件依次为电子管、晶体管、小/中规模集成电路、大/超大规模集成电路。"
    },
    {
      "id": "s05",
      "type": "single",
      "moduleId": "hardware",
      "score": 1,
      "difficulty": 1,
      "stem": "CPU中负责完成算术运算和逻辑运算的部件是（ ）。",
      "options": ["控制器", "运算器（ALU）", "存储器", "输入设备"],
      "answer": 1,
      "explanation": "ALU（算术逻辑单元）负责算术运算和逻辑运算；控制器是整个CPU的指挥控制中心。"
    },
    {
      "id": "s06",
      "type": "single",
      "moduleId": "hardware",
      "score": 1,
      "difficulty": 1,
      "stem": "CPU可以直接访问的存储器是（ ）。",
      "options": ["硬盘", "内存", "光盘", "U盘"],
      "answer": 1,
      "explanation": "CPU直接与主存通信；硬盘通过I/O控制器间接通信。"
    },
    {
      "id": "s07",
      "type": "single",
      "moduleId": "hardware",
      "score": 1,
      "difficulty": 2,
      "stem": "下列关于Cache的说法，正确的是（ ）。",
      "options": ["容量大、速度慢", "是非易失性存储器", "位于CPU内部，容量小、速度快、易失", "用于永久保存数据"],
      "answer": 2,
      "explanation": "Cache位于CPU内部，容量小、速度快、易失，是临时性数据缓冲，不是长期存储。"
    },
    {
      "id": "s08",
      "type": "single",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 2,
      "stem": "8位补码 11101010 对应的十进制数是（ ）。",
      "options": ["-22", "-21", "22", "234"],
      "answer": 0,
      "explanation": "11101010的符号位为1，是负数；取反加1得到10010110，即绝对值为22，所以结果为-22。"
    },
    {
      "id": "s09",
      "type": "single",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 1,
      "stem": "二进制数 10101011 转换为十六进制数是（ ）。",
      "options": ["AB", "BA", "253", "171"],
      "answer": 0,
      "explanation": "从右向左每4位一组：1010对应A，1011对应B，所以结果为AB。"
    },
    {
      "id": "s10",
      "type": "single",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 1,
      "stem": "逻辑运算 10101001 AND 01100101 的结果是（ ）。",
      "options": ["00100001", "11101101", "00101001", "10101001"],
      "answer": 0,
      "explanation": "与运算逐位计算，全1为1，否则为0：10101001 ∧ 01100101 = 00100001。"
    },
    {
      "id": "s11",
      "type": "single",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 1,
      "stem": "十进制数 25 转换为二进制数是（ ）。",
      "options": ["11001", "11010", "10101", "10011"],
      "answer": 0,
      "explanation": "25 = 16 + 8 + 1，所以二进制为11001。"
    },
    {
      "id": "s12",
      "type": "single",
      "moduleId": "encoding",
      "score": 1,
      "difficulty": 1,
      "stem": "在UTF-8编码中，一个常用汉字通常占用（ ）字节。",
      "options": ["1", "2", "3", "4"],
      "answer": 2,
      "explanation": "UTF-8中ASCII占1字节，欧洲文字等常占2字节，常用汉字占3字节，辅助平面符号占4字节。"
    },
    {
      "id": "s13",
      "type": "single",
      "moduleId": "encoding",
      "score": 1,
      "difficulty": 1,
      "stem": "下列中文字符编码标准中，采用变长1～4字节编码的是（ ）。",
      "options": ["GB2312", "GBK", "GB18030", "Big5"],
      "answer": 2,
      "explanation": "GB2312、GBK、Big5均为定长2字节；GB18030采用1～4字节变长编码，收录70244个汉字和符号。"
    },
    {
      "id": "s14",
      "type": "single",
      "moduleId": "encoding",
      "score": 1,
      "difficulty": 2,
      "stem": "16位量化精度可以表示多少个量化等级？",
      "options": ["256", "1024", "65536", "65535"],
      "answer": 2,
      "explanation": "n位量化有2的n次方个等级，16位为2^16=65536级；PPT中的65535是笔误。"
    },
    {
      "id": "s15",
      "type": "single",
      "moduleId": "programming",
      "score": 1,
      "difficulty": 1,
      "stem": "结构化程序设计的三种基本控制结构是（ ）。",
      "options": ["顺序、选择、循环", "输入、处理、输出", "类、对象、方法", "顺序、跳转、中断"],
      "answer": 0,
      "explanation": "结构化程序设计使用顺序、选择、循环三种控制结构。"
    },
    {
      "id": "s16",
      "type": "single",
      "moduleId": "programming",
      "score": 1,
      "difficulty": 2,
      "stem": "关于类和对象，下列说法正确的是（ ）。",
      "options": ["类是实例，对象是模板", "一个类只能生成一个对象", "一个对象只能由一个类实例化", "对象不能包含方法"],
      "answer": 2,
      "explanation": "类是模板，对象是实例；一个类可以生成多个对象，一个对象只能由一个类实例化；对象包含属性和方法。"
    },
    {
      "id": "s17",
      "type": "single",
      "moduleId": "os",
      "score": 1,
      "difficulty": 2,
      "stem": "进程从运行状态变为等待状态，通常是因为（ ）。",
      "options": ["时间片用完", "等待I/O或事件", "被调度程序选中", "进程执行结束"],
      "answer": 1,
      "explanation": "运行→等待：I/O或事件等待；运行→就绪：中断（如时间片用完）；就绪→运行：分派；运行→终止：退出。"
    },
    {
      "id": "s18",
      "type": "single",
      "moduleId": "os",
      "score": 1,
      "difficulty": 1,
      "stem": "在分页存储管理中，逻辑地址由（ ）组成。",
      "options": ["页号和偏移量", "段号和页号", "物理块号和偏移量", "目录号和文件名"],
      "answer": 0,
      "explanation": "分页逻辑地址 =〈页号，偏移量〉；通过页表把页号映射为物理块号。"
    },
    {
      "id": "s19",
      "type": "single",
      "moduleId": "os",
      "score": 1,
      "difficulty": 1,
      "stem": "文件物理组织方式主要由（ ）决定。",
      "options": ["用户", "操作系统", "编译器", "数据库管理员"],
      "answer": 1,
      "explanation": "文件物理组织由操作系统决定；访问约束 = 用户访问权限 + 文件属性。"
    },
    {
      "id": "s20",
      "type": "single",
      "moduleId": "database",
      "score": 1,
      "difficulty": 1,
      "stem": "数据库系统由（ ）组成。",
      "options": ["DB + DBMS + 应用程序", "数据库 + 操作系统 + 硬件", "DBMS + SQL + 文件", "数据库 + 网络 + 用户"],
      "answer": 0,
      "explanation": "数据库系统 = 数据库（DB）+ 数据库管理系统（DBMS）+ 应用程序。"
    },
    {
      "id": "s21",
      "type": "single",
      "moduleId": "database",
      "score": 1,
      "difficulty": 1,
      "stem": "在关系数据库中，从表中选出满足条件的行，这种操作称为（ ）。",
      "options": ["投影", "选择", "连接", "更新"],
      "answer": 1,
      "explanation": "选择是按行筛选；投影是按列筛选；连接是多表合并。"
    },
    {
      "id": "s22",
      "type": "single",
      "moduleId": "database",
      "score": 1,
      "difficulty": 2,
      "stem": "关系模式满足1NF，是指（ ）。",
      "options": ["消除部分依赖", "消除传递依赖", "属性不可再分", "主键唯一"],
      "answer": 2,
      "explanation": "1NF要求列原子、不可再分；2NF消除部分函数依赖；3NF消除传递函数依赖。"
    },
    {
      "id": "s23",
      "type": "single",
      "moduleId": "network",
      "score": 1,
      "difficulty": 1,
      "stem": "下列属于应用层协议的是（ ）。",
      "options": ["IP", "TCP", "DNS", "ARP"],
      "answer": 2,
      "explanation": "DNS属于应用层；TCP属于传输层；IP属于网络层；ARP在TCP/IP模型中通常归入网络接口层。"
    },
    {
      "id": "s24",
      "type": "single",
      "moduleId": "network",
      "score": 1,
      "difficulty": 1,
      "stem": "IPv4地址 130.25.8.1 属于（ ）。",
      "options": ["A类", "B类", "C类", "D类"],
      "answer": 1,
      "explanation": "第一组为130，处于128～191之间，所以是B类地址。"
    },
    {
      "id": "s25",
      "type": "single",
      "moduleId": "network",
      "score": 1,
      "difficulty": 1,
      "stem": "TCP三次握手中，第二次握手服务器发送的报文是（ ）。",
      "options": ["SYN", "ACK", "SYN+ACK", "FIN"],
      "answer": 2,
      "explanation": "第一次客户端发SYN；第二次服务器回SYN+ACK；第三次客户端回ACK。"
    },
    {
      "id": "s26",
      "type": "single",
      "moduleId": "network",
      "score": 1,
      "difficulty": 2,
      "stem": "下列IP地址中属于私有地址的是（ ）。",
      "options": ["8.8.8.8", "172.16.1.1", "169.254.1.1", "192.169.1.1"],
      "answer": 1,
      "explanation": "私网保留地址为10.0.0.0/8、172.16.0.0/12、192.168.0.0/16；169.254.x.x是APIPA，不是私网。"
    },
    {
      "id": "s27",
      "type": "single",
      "moduleId": "thinking",
      "score": 1,
      "difficulty": 2,
      "stem": "死锁的四个必要条件不包括（ ）。",
      "options": ["互斥", "循环等待", "非抢占", "可中断"],
      "answer": 3,
      "explanation": "死锁四个必要条件：互斥、持有并等待、非抢占、循环等待；打破任一条件即可避免死锁。"
    },
    {
      "id": "s28",
      "type": "single",
      "moduleId": "hot",
      "score": 1,
      "difficulty": 1,
      "stem": "大数据4V模型不包括（ ）。",
      "options": ["Volume", "Variety", "Velocity", "Virtualization"],
      "answer": 3,
      "explanation": "大数据4V：Volume（体量大）、Variety（类型多）、Velocity（速度快）、Value（价值密度低）。"
    },
    {
      "id": "s29",
      "type": "single",
      "moduleId": "hot",
      "score": 1,
      "difficulty": 1,
      "stem": "云计算中，提供虚拟机、存储和网络等底层资源的是（ ）。",
      "options": ["IaaS", "PaaS", "SaaS", "DaaS"],
      "answer": 0,
      "explanation": "IaaS基础设施即服务提供虚拟机、存储、网络等底层硬件资源；PaaS提供开发运行平台；SaaS提供应用软件。"
    },
    {
      "id": "s30",
      "type": "single",
      "moduleId": "hot",
      "score": 1,
      "difficulty": 2,
      "stem": "机器学习流程中，在“创建模型”之前的一步是（ ）。",
      "options": ["模型测试", "未知对象预测", "训练数据集", "数据可视化"],
      "answer": 2,
      "explanation": "机器学习基本流程：获取数据→数据预处理→训练数据集→创建模型→模型测试与未知对象预测。"
    },

    {
      "id": "m01",
      "type": "multiple",
      "moduleId": "ch1",
      "score": 2,
      "difficulty": 2,
      "stem": "下列关于图灵和冯·诺依曼的说法，正确的有（ ）。",
      "options": ["图灵提出了图灵机模型", "图灵提出了存储程序思想", "冯·诺依曼提出了五大部件和存储程序思想", "图灵测试用于判断机器是否表现出人类智能"],
      "answer": [0, 2, 3],
      "explanation": "图灵提出图灵机、图灵测试等；存储程序思想由冯·诺依曼提出，所以B错误。"
    },
    {
      "id": "m02",
      "type": "multiple",
      "moduleId": "hardware",
      "score": 2,
      "difficulty": 2,
      "stem": "关于CPU和存储，下列说法正确的有（ ）。",
      "options": ["ALU负责算术和逻辑运算", "控制器是整个CPU的指挥控制中心", "CPU可以直接访问硬盘", "Cache是易失性临时缓冲"],
      "answer": [0, 1, 3],
      "explanation": "CPU直接与主存通信，与硬盘通过I/O控制器间接通信，所以C错误。"
    },
    {
      "id": "m03",
      "type": "multiple",
      "moduleId": "logic",
      "score": 2,
      "difficulty": 2,
      "stem": "下列关于补码和逻辑运算的说法，正确的有（ ）。",
      "options": ["正数的原码、反码、补码相同", "负数的补码等于反码加1", "逻辑运算会产生进位", "异或运算相同为0、相异为1"],
      "answer": [0, 1, 3],
      "explanation": "逻辑运算是按位运算，不产生进位/借位，所以C错误。"
    },
    {
      "id": "m04",
      "type": "multiple",
      "moduleId": "encoding",
      "score": 2,
      "difficulty": 2,
      "stem": "下列关于字符编码的说法，正确的有（ ）。",
      "options": ["ASCII是应用最广泛的字符编码", "GBK采用2字节定长编码", "UTF-8中常用汉字通常占3字节", "Unicode是一种具体的变长编码方案"],
      "answer": [0, 1, 2],
      "explanation": "Unicode是字符集，不是一种具体编码方案；UTF-8是Unicode的一种编码方式，所以D错误。"
    },
    {
      "id": "m05",
      "type": "multiple",
      "moduleId": "programming",
      "score": 2,
      "difficulty": 2,
      "stem": "关于面向对象，下列说法正确的有（ ）。",
      "options": ["类是对象的模板", "一个类可以生成多个对象", "对象可以包含属性和方法", "“可复用”是结构化三原则之一"],
      "answer": [0, 1, 2],
      "explanation": "结构化三原则是顺序、选择、循环，不包括可复用，所以D错误。"
    },
    {
      "id": "m06",
      "type": "multiple",
      "moduleId": "os",
      "score": 2,
      "difficulty": 2,
      "stem": "关于操作系统和文件，下列说法正确的有（ ）。",
      "options": ["OS是最重要的系统软件", "OS直接运行于裸机", "文件物理组织由操作系统决定", "用户访问权限与文件属性无关"],
      "answer": [0, 1, 2],
      "explanation": "访问约束 = 用户访问权限 + 文件属性，所以D错误。"
    },
    {
      "id": "m07",
      "type": "multiple",
      "moduleId": "database",
      "score": 2,
      "difficulty": 2,
      "stem": "关于数据库，下列说法正确的有（ ）。",
      "options": ["数据库系统包括DB、DBMS和应用程序", "关系模型中行称为元组", "选择操作是按行筛选", "1NF要求消除传递依赖"],
      "answer": [0, 1, 2],
      "explanation": "1NF要求列原子；消除传递依赖是3NF的要求，所以D错误。"
    },
    {
      "id": "m08",
      "type": "multiple",
      "moduleId": "network",
      "score": 2,
      "difficulty": 2,
      "stem": "关于TCP和UDP，下列说法正确的有（ ）。",
      "options": ["TCP面向连接", "UDP首部只有8字节", "UDP支持广播和多播", "TCP不保证数据有序"],
      "answer": [0, 1, 2],
      "explanation": "TCP面向连接、可靠、有序；UDP无连接、不可靠、不保证顺序，首部8字节，支持广播/多播。"
    },
    {
      "id": "m09",
      "type": "multiple",
      "moduleId": "network",
      "score": 2,
      "difficulty": 2,
      "stem": "关于IP地址和网络协议，下列说法正确的有（ ）。",
      "options": ["IPv4地址是32位", "10.0.0.0/8是私网地址", "DHCP属于应用层", "IP协议保证数据包可靠到达"],
      "answer": [0, 1, 2],
      "explanation": "IP协议不可靠、无连接、尽力而为，不保证可靠到达，所以D错误。"
    },
    {
      "id": "m10",
      "type": "multiple",
      "moduleId": "thinking",
      "score": 2,
      "difficulty": 2,
      "stem": "关于计算思维和死锁，下列说法正确的有（ ）。",
      "options": ["计算思维包括抽象、分解、模式识别、算法设计、自动化", "死锁需要互斥条件", "打破死锁任一必要条件可避免死锁", "P类问题是多项式时间可验证的问题"],
      "answer": [0, 1, 2],
      "explanation": "P类问题是多项式时间可求解的问题；NP类问题是多项式时间可验证的问题，所以D错误。"
    },
    {
      "id": "m11",
      "type": "multiple",
      "moduleId": "hot",
      "score": 2,
      "difficulty": 2,
      "stem": "关于人工智能和机器学习，下列说法正确的有（ ）。",
      "options": ["图灵测试由图灵提出", "人工智能三大流派包括符号主义、连接主义、行为主义", "机器学习一定需要预设固定程序指令", "CNN通常包含卷积层和池化层"],
      "answer": [0, 1, 3],
      "explanation": "机器学习让计算机依托数据学习规律，而不是依赖预设的固定程序指令，所以C错误。"
    },
    {
      "id": "m12",
      "type": "multiple",
      "moduleId": "hot",
      "score": 2,
      "difficulty": 2,
      "stem": "关于云计算和大数据，下列说法正确的有（ ）。",
      "options": ["云计算具有按需服务、资源共享、弹性伸缩等特点", "IaaS提供虚拟机、存储、网络等底层资源", "大数据4V包括Volume、Variety、Velocity、Value", "数据挖掘三原则之一是“要样本不要全体”"],
      "answer": [0, 1, 2],
      "explanation": "数据挖掘三原则是“要全体不要抽样、要效率不要绝对精确、要相关不要因果”，所以D错误。"
    },

    {
      "id": "j01",
      "type": "judge",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "ENIAC采用了存储程序思想，是世界上第一台存储程序计算机。",
      "answer": false,
      "explanation": "ENIAC采用电子管和十进制，不是存储程序计算机；按本课程课件，EDVAC是第一台实现存储程序思想的计算机。"
    },
    {
      "id": "j02",
      "type": "judge",
      "moduleId": "ch1",
      "score": 1,
      "difficulty": 1,
      "stem": "软件不会磨损，但会退化；功能不断变更是软件退化的主要原因。",
      "answer": true,
      "explanation": "软件是逻辑元素，不存在物理磨损，但会因功能变更等原因退化。"
    },
    {
      "id": "j03",
      "type": "judge",
      "moduleId": "hardware",
      "score": 1,
      "difficulty": 1,
      "stem": "Cache是一种非易失性存储器，断电后数据不会丢失。",
      "answer": false,
      "explanation": "Cache是易失性存储器，断电后数据消失，属于临时性数据缓冲。"
    },
    {
      "id": "j04",
      "type": "judge",
      "moduleId": "hardware",
      "score": 1,
      "difficulty": 1,
      "stem": "CPU可以直接访问硬盘中的数据。",
      "answer": false,
      "explanation": "CPU直接与主存通信，与硬盘通过I/O控制器间接通信。"
    },
    {
      "id": "j05",
      "type": "judge",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 2,
      "stem": "补码运算中，符号位可以与数值位一起参与运算。",
      "answer": true,
      "explanation": "补码的符号位和数值位一起参与运算；有进位时，如不溢出则舍去。"
    },
    {
      "id": "j06",
      "type": "judge",
      "moduleId": "logic",
      "score": 1,
      "difficulty": 1,
      "stem": "逻辑与运算中，只有两个位都为1时结果才为1。",
      "answer": true,
      "explanation": "与运算“全1为1，否则为0”。"
    },
    {
      "id": "j07",
      "type": "judge",
      "moduleId": "encoding",
      "score": 1,
      "difficulty": 2,
      "stem": "UTF-8编码需要考虑字节序问题。",
      "answer": false,
      "explanation": "UTF-8不需要考虑字节序；UTF-16编码才需要考虑字节序问题。"
    },
    {
      "id": "j08",
      "type": "judge",
      "moduleId": "encoding",
      "score": 1,
      "difficulty": 1,
      "stem": "8位量化可以表示256个量化等级。",
      "answer": true,
      "explanation": "n位量化有2的n次方个等级，8位有2^8=256个等级。"
    },
    {
      "id": "j09",
      "type": "judge",
      "moduleId": "programming",
      "score": 1,
      "difficulty": 1,
      "stem": "结构化程序设计的三种控制结构是顺序、选择、循环。",
      "answer": true,
      "explanation": "顺序、选择、循环是结构化程序设计的三种基本控制结构。"
    },
    {
      "id": "j10",
      "type": "judge",
      "moduleId": "programming",
      "score": 1,
      "difficulty": 2,
      "stem": "一个对象可以由多个类实例化。",
      "answer": false,
      "explanation": "类可以生成多个对象，但一个对象只能由一个类实例化。"
    },
    {
      "id": "j11",
      "type": "judge",
      "moduleId": "os",
      "score": 1,
      "difficulty": 2,
      "stem": "进程从运行状态变为就绪状态可能是由于时间片用完。",
      "answer": true,
      "explanation": "运行中的进程时间片用完或被中断时，会回到就绪状态。"
    },
    {
      "id": "j12",
      "type": "judge",
      "moduleId": "os",
      "score": 1,
      "difficulty": 1,
      "stem": "文件物理组织由用户决定。",
      "answer": false,
      "explanation": "文件物理组织由操作系统决定。"
    },
    {
      "id": "j13",
      "type": "judge",
      "moduleId": "database",
      "score": 1,
      "difficulty": 1,
      "stem": "E-R图转换为关系模式属于逻辑设计。",
      "answer": true,
      "explanation": "E-R图转关系模式属于数据库设计的逻辑设计阶段，不是概念设计。"
    },
    {
      "id": "j14",
      "type": "judge",
      "moduleId": "database",
      "score": 1,
      "difficulty": 2,
      "stem": "关系数据库的2NF要求消除传递依赖。",
      "answer": false,
      "explanation": "2NF消除部分函数依赖；3NF消除传递函数依赖。"
    },
    {
      "id": "j15",
      "type": "judge",
      "moduleId": "network",
      "score": 1,
      "difficulty": 2,
      "stem": "Wi-Fi中通常使用CSMA/CA进行冲突避免。",
      "answer": true,
      "explanation": "Wi-Fi使用CSMA/CA；CSMA/CD用于早期共享式/半双工以太网；交换式全双工以太网不需要CSMA/CD。"
    },
    {
      "id": "j16",
      "type": "judge",
      "moduleId": "network",
      "score": 1,
      "difficulty": 2,
      "stem": "UDP是无连接的协议，因此不需要使用端口号。",
      "answer": false,
      "explanation": "UDP无连接，但仍然使用端口号来标识应用进程。"
    },
    {
      "id": "j17",
      "type": "judge",
      "moduleId": "network",
      "score": 1,
      "difficulty": 1,
      "stem": "IP协议是不可靠、无连接的协议，不负责数据包的重组。",
      "answer": true,
      "explanation": "IP提供尽力而为的服务，不保证顺序和可靠到达；TCP负责重组。"
    },
    {
      "id": "j18",
      "type": "judge",
      "moduleId": "thinking",
      "score": 1,
      "difficulty": 1,
      "stem": "死锁的四个必要条件是互斥、持有并等待、非抢占和循环等待。",
      "answer": true,
      "explanation": "死锁四条件：互斥、持有并等待、非抢占、循环等待；打破任一条件即可避免死锁。"
    },
    {
      "id": "j19",
      "type": "judge",
      "moduleId": "hot",
      "score": 1,
      "difficulty": 1,
      "stem": "大数据4V中的Value指的是数据价值密度低。",
      "answer": true,
      "explanation": "4V中的Value指价值密度低，海量数据中有价值的信息占比低。"
    },
    {
      "id": "j20",
      "type": "judge",
      "moduleId": "hot",
      "score": 1,
      "difficulty": 1,
      "stem": "IaaS、PaaS、SaaS中，SaaS提供的是底层硬件资源。",
      "answer": false,
      "explanation": "IaaS提供底层硬件资源；PaaS提供开发运行平台；SaaS提供可直接使用的应用软件。"
    },

    {
      "id": "c01",
      "type": "comprehensive",
      "moduleId": "ch1",
      "score": 8,
      "difficulty": 2,
      "stem": "简述冯·诺依曼计算机的主要设计思想（五大部件和存储程序），并说明ENIAC与EDVAC的主要区别。",
      "reference": "（1）五大部件：运算器、控制器、存储器、输入设备、输出设备。\n（2）采用二进制表示数据和指令。\n（3）存储程序：指令和数据存放在存储器中，计算机自动按顺序取出指令并执行。\n（4）ENIAC：1946年，采用电子管和十进制，不是存储程序计算机。\n（5）EDVAC：按本课程课件，是第一台实现存储程序思想的计算机。",
      "rubric": [
        { "text": "列出五大部件：运算器、控制器、存储器、输入设备、输出设备", "points": 3 },
        { "text": "说明存储程序思想：指令和数据存入存储器、自动取出并执行", "points": 2 },
        { "text": "准确区分ENIAC与EDVAC：ENIAC不是存储程序，EDVAC按课件是实现存储程序思想的计算机", "points": 3 }
      ],
      "explanation": "本题综合第1章关键人物与计算机、第2章五大部件与存储程序思想。答题时先列五大部件，再解释存储程序，最后比较两台计算机。"
    },
    {
      "id": "c02",
      "type": "comprehensive",
      "moduleId": "programming",
      "score": 8,
      "difficulty": 2,
      "stem": "简述结构化程序设计的基本思想，并比较类与对象的关系。",
      "reference": "（1）结构化程序设计采用自顶向下、逐步求精、模块化的设计方法。\n（2）使用顺序、选择、循环三种控制结构，每个模块只有一个入口、一个出口。\n（3）类是模板，对象是实例；一个类可以生成多个对象。\n（4）一个对象只能由一个类实例化。\n（5）类包括属性和方法：属性描述特征，方法描述行为；对象是可重用的模块式组件。",
      "rubric": [
        { "text": "结构化设计方法：自顶向下、逐步求精、模块化", "points": 3 },
        { "text": "三种控制结构及单入口单出口", "points": 2 },
        { "text": "类与对象：模板/实例、一类多对象、一个对象由一个类实例化、属性与方法", "points": 3 }
      ],
      "explanation": "注意“可复用”不是结构化三原则；类与对象的关系要写清“模板/实例”和“一对多”。"
    },
    {
      "id": "c03",
      "type": "comprehensive",
      "moduleId": "os",
      "score": 8,
      "difficulty": 2,
      "stem": "简述进程的三种基本状态及其转换关系，并说明分页管理中逻辑地址到物理地址的转换过程。",
      "reference": "（1）进程三种基本状态：就绪、运行、等待。\n（2）就绪→运行：被进程调度程序选中（分派）。\n（3）运行→就绪：时间片用完或被中断。\n（4）运行→等待：等待I/O或事件。\n（5）等待→就绪：I/O或事件完成。\n（6）分页管理：逻辑地址 =〈页号，偏移量〉；页号 = 逻辑地址 ÷ 页面大小，偏移量 = 逻辑地址 MOD 页面大小。\n（7）查页表得到物理块号；物理地址 = 物理块号 × 页面大小 + 偏移量。",
      "rubric": [
        { "text": "三种基本状态：就绪、运行、等待", "points": 2 },
        { "text": "就绪↔运行、运行→等待、等待→就绪、运行→终止等转换关系", "points": 3 },
        { "text": "分页地址映射步骤与公式", "points": 3 }
      ],
      "explanation": "进程状态题要写清触发条件；分页题要写出页号、偏移量和物理地址三步。"
    },
    {
      "id": "c04",
      "type": "comprehensive",
      "moduleId": "database",
      "score": 8,
      "difficulty": 2,
      "stem": "简述数据库的三层模式和两级映像，并说明1NF、2NF、3NF的要求。",
      "reference": "（1）三层模式：外模式、概念模式、内模式。\n（2）两级映像：外模式/概念模式映像保证逻辑独立性；概念模式/内模式映像保证物理独立性。\n（3）1NF：属性原子，列不可再分。\n（4）2NF：在1NF基础上消除部分函数依赖。\n（5）3NF：在2NF基础上消除传递函数依赖。",
      "rubric": [
        { "text": "三层模式：外模式、概念模式、内模式", "points": 3 },
        { "text": "两级映像与逻辑独立性、物理独立性", "points": 2 },
        { "text": "1NF列原子、2NF消部分依赖、3NF消传递依赖", "points": 3 }
      ],
      "explanation": "记忆口诀：外逻内物；范式口诀：一列、二全、三传。"
    },
    {
      "id": "c05",
      "type": "comprehensive",
      "moduleId": "network",
      "score": 8,
      "difficulty": 2,
      "stem": "简述TCP三次握手的过程，并比较TCP与UDP的主要特点。",
      "reference": "（1）第一次握手：客户端向服务器发送SYN报文，等待服务器确认。\n（2）第二次握手：服务器收到SYN后，向客户端发送SYN+ACK报文。\n（3）第三次握手：客户端收到SYN+ACK后，向服务器发送ACK确认报文，连接建立。\n（4）TCP：面向连接、可靠、有序，支持分段编号、确认重传和流量控制。\n（5）UDP：无连接、不可靠，不保证顺序，首部8字节，支持广播/多播，传输更快。",
      "rubric": [
        { "text": "三次握手：SYN、SYN+ACK、ACK及先后顺序", "points": 3 },
        { "text": "三次握手的目的：在不可靠信道上可靠传输/建立连接", "points": 1 },
        { "text": "TCP与UDP在连接、可靠性、有序性、首部大小、广播/多播等方面的比较", "points": 4 }
      ],
      "explanation": "TCP通信分为连接建立、数据传输、连接释放三个阶段；三次握手发生在连接建立阶段。"
    },
    {
      "id": "c06",
      "type": "comprehensive",
      "moduleId": "network",
      "score": 8,
      "difficulty": 2,
      "stem": "简述计算机系统不安全的主要原因，并列出防火墙的主要功能。",
      "reference": "（1）系统不安全的原因：程序设计漏洞、用户操作不当、外部攻击。\n（2）防火墙功能：①所有内外网数据都必须经过防火墙；②只有安全策略允许的数据才能通过；③防火墙自身受攻击后仍能稳定工作；④有效过滤和屏蔽有害服务和信息；⑤防止某个网段故障传播到整个网络；⑥记录和统计网络的使用情况。",
      "rubric": [
        { "text": "系统不安全的三类原因：程序设计漏洞、用户操作不当、外部攻击", "points": 2 },
        { "text": "防火墙六项功能（每项1分）", "points": 6 }
      ],
      "explanation": "外部攻击形式主要包括计算机病毒、恶意软件、黑客攻击；防火墙六功能可按“经过、放行、稳定、过滤、隔离、记录”记忆。"
    },

    {
      "id": "a01",
      "type": "application",
      "moduleId": "logic",
      "score": 8,
      "difficulty": 2,
      "stem": "完成下列数制转换与比较：（1）将十进制数25转换为二进制数；（2）将二进制数10101011转换为十六进制数；（3）比较(17)8、(1E)16和(1111)2的大小。",
      "reference": "（1）25÷2取余，倒序排列，得到25=(11001)2。\n（2）1010对应A，1011对应B，所以(10101011)2=(AB)16。\n（3）(17)8=1×8+7=15；(1E)16=1×16+14=30；(1111)2=15。所以(1E)16最大。",
      "rubric": [
        { "text": "十进制25转二进制，过程或结果正确", "points": 2 },
        { "text": "二进制转十六进制，4位一组，结果AB", "points": 2 },
        { "text": "三个数分别换算为十进制15、30、15，并判断(1E)16最大", "points": 4 }
      ],
      "explanation": "比较不同进制数的大小时，可以先统一转换为十进制再比较。"
    },
    {
      "id": "a02",
      "type": "application",
      "moduleId": "logic",
      "score": 8,
      "difficulty": 2,
      "stem": "写出(-22)10的8位原码、反码和补码，并用补码计算(-22)+9，判断结果是否溢出。",
      "reference": "（1）|-22|=22=(10110)2，8位原码为10010110。\n（2）反码：符号位不变，其余位取反，得到11101001。\n（3）补码：反码加1，得到11101010。\n（4）(+9)的8位补码为00001001。\n（5）补码相加：11101010 + 00001001 = 11110011。\n（6）结果11110011是负数，对应的绝对值为00001101=13，所以(-22)+9=-13；异号相加，不溢出。",
      "rubric": [
        { "text": "原码10010110", "points": 2 },
        { "text": "反码11101001", "points": 2 },
        { "text": "补码11101010", "points": 2 },
        { "text": "补码加法结果11110011，判断结果-13且不溢出", "points": 2 }
      ],
      "explanation": "补码运算时符号位一起参与；有进位时，如不溢出则舍去；同号相加结果异号要判断溢出。"
    },
    {
      "id": "a03",
      "type": "application",
      "moduleId": "network",
      "score": 8,
      "difficulty": 2,
      "stem": "判断下列IPv4地址的类别，并指出哪些是私有地址：130.25.8.1、192.168.1.10、172.20.5.6、10.0.0.5、169.254.1.1。",
      "reference": "（1）130.25.8.1：第一组130，属于B类。\n（2）192.168.1.10：第一组192，属于C类；属于私有地址192.168.0.0/16。\n（3）172.20.5.6：第一组172，属于B类；属于私有地址172.16.0.0/12（172.16～172.31）。\n（4）10.0.0.5：第一组10，属于A类；属于私有地址10.0.0.0/8。\n（5）169.254.1.1：第一组169，属于B类；169.254.x.x是APIPA，不是私有地址。",
      "rubric": [
        { "text": "五个地址的类别判断正确（B、C、B、A、B）", "points": 5 },
        { "text": "指出192.168.1.10、172.20.5.6、10.0.0.5为私有地址", "points": 2 },
        { "text": "指出169.254.x.x是APIPA，不是私网地址", "points": 1 }
      ],
      "explanation": "私网保留地址：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16；169.254.x.x是APIPA。"
    },
    {
      "id": "a04",
      "type": "application",
      "moduleId": "os",
      "score": 8,
      "difficulty": 2,
      "stem": "某系统页面大小为1KB。某进程的逻辑地址为2500，页表显示第2页映射到物理块5。求该逻辑地址的页号、页内偏移量，并计算对应的物理地址。",
      "reference": "（1）页面大小为1KB=1024。\n（2）页号 = 2500 ÷ 1024 = 2（取整数部分）。\n（3）页内偏移量 = 2500 MOD 1024 = 452。\n（4）查页表：第2页映射到物理块5。\n（5）物理地址 = 5 × 1024 + 452 = 5572。",
      "rubric": [
        { "text": "页号 = 2", "points": 2 },
        { "text": "页内偏移量 = 452", "points": 2 },
        { "text": "物理地址公式：物理块号×页面大小+偏移量", "points": 2 },
        { "text": "物理地址 = 5572", "points": 2 }
      ],
      "explanation": "分页公式：页号=逻辑地址÷页面大小，偏移=逻辑地址 MOD 页面大小，物理地址=物理块号×页面大小+偏移。"
    },
    {
      "id": "a05",
      "type": "application",
      "moduleId": "encoding",
      "score": 8,
      "difficulty": 2,
      "stem": "已知汉字“中”的Unicode码点为4E2D。写出它按UTF-8编码后的字节，并说明UTF-8为什么不需要考虑字节序。",
      "reference": "（1）4E2D转换为二进制：01001110 00101101。\n（2）汉字使用3字节模板：1110xxxx 10xxxxxx 10xxxxxx。\n（3）填入码点得到：11100100 10111000 10101101，即E4 B8 AD。\n（4）UTF-8按字节编码，不把多个字节当作一个多字节整数来存放，因此不涉及高低字节谁先谁后的问题。\n（5）UTF-8具有自同步特点，某个字节损坏只影响该字符，不会造成后续字符连锁乱码。",
      "rubric": [
        { "text": "码点4E2D转二进制：01001110 00101101", "points": 2 },
        { "text": "使用UTF-8三字节模板并填入，得到E4 B8 AD", "points": 4 },
        { "text": "说明UTF-8按字节编码、无多字节整数高低字节顺序问题", "points": 2 }
      ],
      "explanation": "UTF-8汉字公式：1110xxxx 10xxxxxx 10xxxxxx；UTF-16才需要考虑字节序。"
    },
    {
      "id": "a06",
      "type": "application",
      "moduleId": "network",
      "score": 8,
      "difficulty": 2,
      "stem": "主机要访问 www.baidu.com，简述DNS域名解析的主要过程（从主机到本地域名服务器，再到根、顶级和权限域名服务器）。",
      "reference": "（1）主机向本地域名服务器发送域名查询请求。\n（2）本地域名服务器先查询自己的DNS缓存，若找到则直接返回；否则继续。\n（3）本地域名服务器向根域名服务器发起请求。\n（4）根域名服务器返回该域名对应的顶级域名服务器地址（如.com顶级域）。\n（5）本地域名服务器向顶级域名服务器请求。\n（6）顶级域名服务器返回权限域名服务器地址。\n（7）本地域名服务器向权限域名服务器请求。\n（8）权限域名服务器返回目标域名对应的IP地址。\n（9）本地域名服务器把IP地址返回给主机。",
      "rubric": [
        { "text": "主机→本地域名服务器，并说明本地缓存查询", "points": 2 },
        { "text": "本地域名服务器→根域名服务器", "points": 1 },
        { "text": "根→顶级域名服务器", "points": 1 },
        { "text": "顶级→权限域名服务器", "points": 2 },
        { "text": "权限域名服务器返回IP，本地DNS再返回主机", "points": 2 }
      ],
      "explanation": "本地域名服务器对根、顶级、权限域名服务器通常是迭代查询；主机对本地域名服务器的查询通常是递归查询。"
    }
  ]
};
