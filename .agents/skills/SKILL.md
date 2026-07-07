# 🛠️ Skill Reference: Redis & Node.js

## Node.js Package Manager Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies listed in `package.json` |
| `npm install <package>` | Install a specific package |
| `npm install -g <package>` | Install a package globally |
| `npm uninstall <package>` | Uninstall a package |
| `npm update` | Update all dependencies to latest versions |
| `npm run <script>` | Run a script defined in `package.json` |
| `npm init` | Initialize a new Node.js project |
| `npm start` | Start the development server |

## npm Scripts (Commonly Used)

| Script | Description |
|--------|-------------|
| `dev` | Start development server |
| `build` | Build production version |
| `start` | Start production server |
| `test` | Run tests |

## Git Commands

| Command | Description |
|---------|-------------|
| `git init` | Initialize a new Git repository |
| `git add <file>` | Add file to staging area |
| `git commit -m "<message>"` | Commit changes |
| `git push` | Push changes to remote repository |
| `git pull` | Pull changes from remote repository |
| `git clone <url>` | Clone a remote repository |
| `git status` | Show status of working directory |
| `git branch` | List branches |
| `git checkout <branch>` | Switch to branch |
| `git merge <branch>` | Merge branches |

## Shell Commands

| Command | Description |
|---------|-------------|
| `cd <directory>` | Change directory |
| `ls` | List files |
| `pwd` | Print working directory |
| `mkdir <directory>` | Create directory |
| `rm <file>` | Remove file |
| `rm -r <directory>` | Remove directory |
| `cp <source> <destination>` | Copy file |
| `mv <source> <destination>` | Move file |
| `cat <file>` | Display file contents |
| `clear` | Clear terminal |

## Useful Tools

| Tool | Use Case |
|------|----------|
| **Postman** | API testing and development |
| **Insomnia** | Alternative API client |
| **VS Code** | Code editor |
| **MongoDB Compass** | MongoDB GUI |
| **RedisInsight** | Redis GUI |
| **Cloudflare** | CDN and DNS management |

## Redis Commands

| Command | Description |
|---------|-------------|
| `ping` | Test connection |
| `set <key> <value>` | Set key-value pair |
| `get <key>` | Get value by key |
| `del <key>` | Delete key |
| `keys *` | List all keys |
| `flushdb` | Delete all keys in database |
| `save` | Save database |
| `bgsave` | Background save |

## Important Notes

- Always run `npm install` before starting development
- Use `npm run dev` to start the development server
- Commit changes with meaningful messages
- Push changes to remote repository frequently
- Keep documentation updated

## Code Style Guidelines

- Use camelCase for variable names
- Use PascalCase for component names
- Use snake_case for file names
- Use consistent indentation (2 spaces)
- Add comments for complex logic