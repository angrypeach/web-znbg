# 离线环境 ARM 架构部署指南

本项目已配置为 Docker 容器化部署，且支持 Next.js Standalone 模式以最小化镜像体积。以下步骤将指导您如何在有网环境构建 ARM 镜像，并将其迁移到离线 ARM 服务器上运行。

## 1. 准备工作

确保您的开发机（有网环境）已安装 Docker 和 Docker Buildx（用于跨平台构建）。

## 2. 构建 ARM 架构镜像

在项目根目录下执行以下命令。即使您的开发机是 x86/AMD64 架构，`--platform linux/arm64` 参数也能让您构建出适用于 ARM 服务器的镜像。

```bash
# 构建名为 web-znbg 的镜像，目标平台为 linux/arm64
docker buildx build --platform linux/arm64 -t web-znbg:v1.0 . --load
```

> **注意**: 如果没有启用 buildx，可以先执行 `docker buildx create --use` 初始化。如果只是在本地 ARM 机器（如 Mac M1/M2）上构建，直接运行 `docker build -t web-znbg:v1.0 .` 即可。

## 3. 导出镜像为离线包

构建完成后，将镜像保存为 `.tar` 文件，以便传输到离线环境。

```bash
docker save -o web-znbg-arm64.tar web-znbg:v1.0
```

现在，您会得到一个 `web-znbg-arm64.tar` 文件。请将其通过 U 盘或内网传输到目标的离线 ARM 服务器。

## 4. 在离线环境加载镜像

将 `.tar` 文件复制到离线服务器，然后执行：

```bash
docker load -i web-znbg-arm64.tar
```

验证镜像是否加载成功：

```bash
docker images | grep web-znbg
```

## 5. 启动容器

直接使用 Docker 命令启动服务。Next.js Standalone 模式内置了轻量级服务器。

```bash
docker run -d \
  --name web-znbg-app \
  -p 3000:3000 \
  -v $(pwd)/public/uploads:/app/public/uploads \
  -e DATABASE_URL="file:./dev.db" \
  web-znbg:v1.0
```

### 参数说明：
- `-d`: 后台运行
- `-p 3000:3000`: 映射端口（主机端口:容器端口）。您可以通过 `http://服务器IP:3000` 访问。
- `-v ...`: 挂载上传目录，确保持久化存储上传的文件。如果不挂载，容器重启后上传的文件会丢失。
- `-e ...`: 设置环境变量。根据实际情况配置数据库连接或其他变量。

## 6. 使用 Docker Compose (可选推荐)

如果离线环境安装了 Docker Compose，建议创建一个 [docker-compose.yml](file:///home/xt/docker-compose.yml) 文件以便于管理。

**docker-compose.yml**:
```yaml
version: '3'
services:
  web:
    image: web-znbg:v1.0
    container_name: web-znbg-app
    ports:
      - "3000:3000"
    volumes:
      - ./uploads:/app/public/uploads
    environment:
      - NODE_ENV=production
    restart: always
```

启动命令：
```bash
docker-compose up -d
```

## 常见问题

1.  **权限问题**: 如果遇到上传文件权限错误，请确保挂载的宿主机目录具有写入权限。容器内默认使用 `nextjs` 用户 (UID 1001)。
2.  **数据库**: 如果使用 SQLite，请确保数据库文件也被通过 Volume 挂载出来，否则数据会丢失。如果是外部 MySQL/PG，请在 `-e DATABASE_URL` 中正确配置。

---
**构建完成**: 您现在拥有了一个完整的、可移植的 ARM 架构部署包。
