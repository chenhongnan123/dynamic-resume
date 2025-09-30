# 系统架构图

## 整体架构设计

```mermaid
graph TB
    subgraph "表现层 (Presentation Layer)"
        A[React组件化UI界面]
        B[响应式设计]
        C[3D可视化展示组件]
    end
    
    subgraph "应用层 (Application Layer)"
        D[Next.js API路由处理]
        E[业务逻辑处理]
        F[中间件和拦截器]
    end
    
    subgraph "数据访问层 (Data Access Layer)"
        G[Prisma ORM数据访问]
        H[数据库连接管理]
        I[数据模型定义]
    end
    
    subgraph "数据存储层 (Data Storage Layer)"
        J[PostgreSQL关系型数据库]
        K[文件存储系统]
        L[缓存系统]
    end
    
    A --> D
    B --> D
    C --> D
    D --> G
    E --> G
    F --> G
    G --> J
    H --> J
    I --> J
    G --> K
    G --> L
```

## 技术架构图

```mermaid
graph LR
    subgraph "前端技术栈"
        A[Next.js 14.2.4]
        B[React 18.3.1]
        C[TypeScript 5.5.3]
        D[Tailwind CSS 3.4.3]
        E[Framer Motion 11.1.1]
    end
    
    subgraph "3D可视化技术"
        F[Three.js 0.166.1]
        G[@react-three/fiber 8.16.8]
        H[@react-three/drei 9.108.3]
        I[@react-three/rapier 1.4.0]
    end
    
    subgraph "后端技术栈"
        J[Next.js API Routes]
        K[Prisma 5.16.2]
        L[PostgreSQL]
        M[NextAuth.js 4.24.7]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    B --> F
    F --> G
    G --> H
    H --> I
    A --> J
    J --> K
    K --> L
    J --> M
```

## 部署架构图

```mermaid
graph TB
    subgraph "Docker容器化部署"
        A[Next.js应用容器]
        B[PostgreSQL数据库容器]
        C[Nginx反向代理]
    end
    
    subgraph "外部服务"
        D[GitHub OAuth]
        E[文件存储服务]
        F[CDN服务]
    end
    
    subgraph "监控和日志"
        G[性能监控]
        H[错误日志]
        I[访问日志]
    end
    
    A --> B
    C --> A
    A --> D
    A --> E
    A --> F
    A --> G
    A --> H
    A --> I
```




