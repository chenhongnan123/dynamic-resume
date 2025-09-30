# 系统用例图

## 主要用例图

```mermaid
graph TB
    subgraph "用户角色"
        A[未登录用户]
        B[已登录用户]
        C[系统管理员]
    end
    
    subgraph "核心用例"
        D[用户登录]
        E[查看简历]
        F[编辑简历]
        G[文件上传]
        H[语言切换]
        I[3D可视化]
    end
    
    subgraph "扩展用例"
        J[用户注册]
        K[密码重置]
        L[数据导出]
        M[系统监控]
    end
    
    A --> D
    A --> E
    B --> F
    B --> G
    B --> H
    B --> I
    C --> M
    D --> J
    D --> K
    F --> L
```

## 用户认证用例详细流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant S as 系统
    participant G as GitHub
    participant D as 数据库
    
    U->>S: 点击登录按钮
    S->>G: 跳转到GitHub授权页面
    U->>G: 输入GitHub账号密码
    G->>S: 返回授权码
    S->>G: 验证授权码
    G->>S: 返回用户信息
    S->>D: 查询/创建用户记录
    D->>S: 返回用户数据
    S->>U: 登录成功，创建会话
```

## 简历编辑用例流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant S as 系统
    participant A as API
    participant D as 数据库
    
    U->>S: 进入编辑页面
    S->>A: 请求用户数据
    A->>D: 查询用户信息
    D->>A: 返回数据
    A->>S: 返回用户信息
    S->>U: 显示编辑表单
    U->>S: 修改信息并保存
    S->>A: 发送更新请求
    A->>D: 更新数据库
    D->>A: 确认更新
    A->>S: 返回成功状态
    S->>U: 显示保存成功
```

## 3D可视化用例流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant S as 系统
    participant T as Three.js引擎
    participant P as 物理引擎
    
    U->>S: 访问简历页面
    S->>T: 初始化3D场景
    T->>P: 创建物理世界
    P->>T: 返回物理环境
    T->>S: 渲染3D场景
    S->>U: 显示3D简历
    U->>S: 鼠标交互操作
    S->>T: 处理交互事件
    T->>P: 更新物理状态
    P->>T: 返回物理结果
    T->>S: 更新3D渲染
    S->>U: 显示交互效果
```

## 多语言切换用例

```mermaid
stateDiagram-v2
    [*] --> 中文界面
    中文界面 --> 英文界面: 点击语言切换
    英文界面 --> 中文界面: 点击语言切换
    
    中文界面 --> 中文界面: 浏览内容
    英文界面 --> 英文界面: 浏览内容
    
    中文界面 --> [*]: 退出系统
    英文界面 --> [*]: 退出系统
```

## 文件上传用例

```mermaid
graph TB
    subgraph "文件上传流程"
        A[选择文件]
        B[验证文件格式]
        C[检查文件大小]
        D[上传到服务器]
        E[更新数据库记录]
        F[返回下载链接]
    end
    
    subgraph "错误处理"
        G[格式不支持]
        H[文件过大]
        I[上传失败]
        J[网络错误]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    
    B --> G
    C --> H
    D --> I
    D --> J
```

## 系统用例关系图

```mermaid
graph TB
    subgraph "基础用例"
        A[用户登录]
        B[查看简历]
    end
    
    subgraph "核心用例"
        C[编辑简历]
        D[3D可视化]
        E[多语言支持]
    end
    
    subgraph "辅助用例"
        F[文件管理]
        G[数据验证]
        H[错误处理]
    end
    
    A --> C
    A --> D
    A --> E
    B --> C
    C --> F
    C --> G
    D --> H
    E --> H
    F --> H
```




