# 数据库ER图

## 数据库关系图

```mermaid
erDiagram
    User {
        int id PK
        string sub UK
        string platform
        string username UK
        string avatar
        string email
        datetime createdAt
        datetime updatedAt
        string name_en
        string name_zh
        string position_en
        string position_zh
        string introduction_en
        string introduction_zh
        string skills_en
        string skills_zh
        string hireLink
        string fileName
        string filePath
        string password
    }
    
    ProjectExp {
        int id PK
        bigint timestamp UK
        string lang
        int order
        int userid FK
        string usersub
        string username
        string durationTime
        string technology_stack_en
        string technology_stack_zh
        string company_name_en
        string company_name_zh
        string details_en
        string details_zh
        string fileName
        string fileExtension
        int fileSize
        string filePath
        string fileType
        datetime createdAt
        datetime updatedAt
    }
    
    User ||--o{ ProjectExp : "has many"
```

## 数据模型详细设计

```mermaid
graph TB
    subgraph "用户表 (User)"
        A1[id - 主键]
        A2[sub - 第三方平台唯一ID]
        A3[platform - 平台标识]
        A4[username - 用户名]
        A5[avatar - 头像]
        A6[email - 邮箱]
        A7[多语言字段]
        A8[文件相关字段]
    end
    
    subgraph "项目经验表 (ProjectExp)"
        B1[id - 主键]
        B2[timestamp - 时间戳]
        B3[userid - 用户ID外键]
        B4[多语言项目信息]
        B5[文件附件信息]
        B6[时间管理字段]
    end
    
    A1 --> B3
    A2 --> B3
```

## 索引设计

```mermaid
graph LR
    subgraph "User表索引"
        A1[PRIMARY KEY: id]
        A2[UNIQUE: sub]
        A3[UNIQUE: username]
        A4[INDEX: email]
    end
    
    subgraph "ProjectExp表索引"
        B1[PRIMARY KEY: id]
        B2[UNIQUE: timestamp]
        B3[INDEX: userid]
        B4[INDEX: order]
        B5[INDEX: usersub]
    end
```




