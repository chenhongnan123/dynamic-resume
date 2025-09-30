# 数据流程图

## 1. 系统数据流总体架构

```mermaid
graph TB
    subgraph "数据输入层"
        A[用户界面输入]
        B[文件上传]
        C[API请求]
        D[第三方数据]
    end
    
    subgraph "数据处理层"
        E[数据验证]
        F[数据转换]
        G[数据清洗]
        H[数据聚合]
    end
    
    subgraph "数据存储层"
        I[PostgreSQL数据库]
        J[文件存储系统]
        K[缓存系统]
        L[会话存储]
    end
    
    subgraph "数据输出层"
        M[API响应]
        N[页面渲染]
        O[文件下载]
        P[数据导出]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 2. 用户数据流详细图

```mermaid
sequenceDiagram
    participant U as 用户
    participant F as 前端
    participant A as API
    participant D as 数据库
    participant S as 存储
    
    U->>F: 输入用户信息
    F->>A: 发送PUT请求
    A->>A: 数据验证和转换
    A->>D: 更新用户记录
    D->>A: 返回更新结果
    A->>F: 返回成功响应
    F->>U: 显示更新成功
    
    U->>F: 上传头像文件
    F->>A: 发送文件上传请求
    A->>S: 保存文件到存储
    S->>A: 返回文件路径
    A->>D: 更新用户头像路径
    D->>A: 确认更新
    A->>F: 返回文件URL
    F->>U: 显示新头像
```

## 3. 项目经验数据流

```mermaid
graph TB
    subgraph "数据输入"
        A[项目名称]
        B[技术栈]
        C[项目描述]
        D[时间范围]
        E[附件文件]
    end
    
    subgraph "数据处理"
        F[多语言处理]
        G[文件类型验证]
        H[数据格式转换]
        I[时间戳生成]
    end
    
    subgraph "数据存储"
        J[ProjectExp表]
        K[文件系统]
        L[索引创建]
        M[关联关系建立]
    end
    
    subgraph "数据输出"
        N[项目列表展示]
        O[时间线排序]
        P[文件下载]
        Q[搜索过滤]
    end
    
    A --> F
    B --> G
    C --> H
    D --> I
    E --> F
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
    M --> Q
```

## 4. 3D可视化数据流

```mermaid
graph TB
    subgraph "技能数据获取"
        A[从数据库查询技能]
        B[多语言数据处理]
        C[技能标签解析]
        D[数据格式转换]
    end
    
    subgraph "3D场景构建"
        E[创建3D场景]
        F[初始化物理引擎]
        G[生成3D文字对象]
        H[设置材质和动画]
    end
    
    subgraph "渲染处理"
        I[WebGL渲染]
        J[物理计算]
        K[用户交互处理]
        L[动画更新]
    end
    
    subgraph "性能优化"
        M[LOD技术]
        N[纹理优化]
        O[帧率控制]
        P[内存管理]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 5. 多语言数据处理流

```mermaid
graph TB
    subgraph "语言检测"
        A[URL参数检测]
        B[浏览器语言检测]
        C[用户偏好检测]
        D[默认语言设置]
    end
    
    subgraph "翻译数据加载"
        E[加载翻译文件]
        F[解析JSON数据]
        G[缓存翻译内容]
        H[动态内容翻译]
    end
    
    subgraph "内容渲染"
        I[界面文本替换]
        J[动态内容翻译]
        K[日期格式转换]
        L[数字格式转换]
    end
    
    subgraph "状态管理"
        M[语言状态更新]
        N[组件重新渲染]
        O[URL更新]
        P[用户偏好保存]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 6. 文件上传数据流

```mermaid
sequenceDiagram
    participant U as 用户
    participant F as 前端
    participant A as API
    participant V as 验证器
    participant S as 存储
    participant D as 数据库
    
    U->>F: 选择文件
    F->>F: 客户端验证
    F->>A: 发送文件数据
    A->>V: 验证文件类型和大小
    V->>A: 返回验证结果
    
    alt 验证通过
        A->>S: 保存文件到存储
        S->>A: 返回文件路径
        A->>D: 更新数据库记录
        D->>A: 确认更新
        A->>F: 返回成功响应
        F->>U: 显示上传成功
    else 验证失败
        A->>F: 返回错误信息
        F->>U: 显示错误提示
    end
```

## 7. 缓存数据流

```mermaid
graph TB
    subgraph "缓存策略"
        A[用户数据缓存]
        B[翻译数据缓存]
        C[静态资源缓存]
        D[API响应缓存]
    end
    
    subgraph "缓存存储"
        E[内存缓存]
        F[Redis缓存]
        G[CDN缓存]
        H[浏览器缓存]
    end
    
    subgraph "缓存更新"
        I[数据变更触发]
        J[缓存失效]
        K[缓存重建]
        L[缓存预热]
    end
    
    subgraph "缓存优化"
        M[缓存命中率监控]
        N[缓存大小控制]
        O[过期策略]
        P[缓存压缩]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 8. 搜索和过滤数据流

```mermaid
graph TB
    subgraph "搜索输入"
        A[关键词搜索]
        B[技能过滤]
        C[时间范围过滤]
        D[排序条件]
    end
    
    subgraph "数据处理"
        E[搜索词处理]
        F[索引查询]
        G[结果排序]
        H[分页处理]
    end
    
    subgraph "数据库查询"
        I[SQL查询构建]
        J[索引优化]
        K[查询执行]
        L[结果集处理]
    end
    
    subgraph "结果输出"
        M[搜索结果]
        N[高亮显示]
        O[分页导航]
        P[相关推荐]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 9. 数据同步和备份流

```mermaid
graph TB
    subgraph "数据收集"
        A[用户操作数据]
        B[系统日志数据]
        C[性能监控数据]
        D[错误日志数据]
    end
    
    subgraph "数据处理"
        E[数据清洗]
        F[数据压缩]
        G[数据加密]
        H[数据验证]
    end
    
    subgraph "数据存储"
        I[主数据库]
        J[备份数据库]
        K[文件存储]
        L[云存储]
    end
    
    subgraph "数据恢复"
        M[定期备份]
        N[增量备份]
        O[灾难恢复]
        P[数据迁移]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 10. 实时数据更新流

```mermaid
graph TB
    subgraph "数据变更"
        A[用户信息更新]
        B[项目经验更新]
        C[技能标签更新]
        D[文件上传更新]
    end
    
    subgraph "变更检测"
        E[数据库触发器]
        F[应用层监听]
        G[API调用监听]
        H[文件系统监听]
    end
    
    subgraph "实时通知"
        I[WebSocket推送]
        J[Server-Sent Events]
        K[轮询检查]
        L[事件广播]
    end
    
    subgraph "客户端更新"
        M[自动刷新]
        N[增量更新]
        O[冲突解决]
        P[状态同步]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 11. 数据安全和隐私流

```mermaid
graph TB
    subgraph "数据加密"
        A[传输加密]
        B[存储加密]
        C[敏感数据脱敏]
        D[密钥管理]
    end
    
    subgraph "访问控制"
        E[身份认证]
        F[权限验证]
        G[数据访问审计]
        H[操作日志记录]
    end
    
    subgraph "数据保护"
        I[数据备份]
        J[数据恢复]
        K[数据销毁]
        L[隐私合规]
    end
    
    subgraph "安全监控"
        M[异常检测]
        N[安全告警]
        O[威胁分析]
        P[应急响应]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```

## 12. 数据分析和统计流

```mermaid
graph TB
    subgraph "数据收集"
        A[用户行为数据]
        B[系统性能数据]
        C[业务指标数据]
        D[错误日志数据]
    end
    
    subgraph "数据处理"
        E[数据清洗]
        F[数据聚合]
        G[统计分析]
        H[趋势分析]
    end
    
    subgraph "数据可视化"
        I[图表生成]
        J[报表制作]
        K[仪表板更新]
        L[实时监控]
    end
    
    subgraph "决策支持"
        M[性能优化建议]
        N[功能改进建议]
        O[容量规划]
        P[风险评估]
    end
    
    A --> E
    B --> F
    C --> G
    D --> H
    E --> I
    F --> J
    G --> K
    H --> L
    I --> M
    J --> N
    K --> O
    L --> P
```




