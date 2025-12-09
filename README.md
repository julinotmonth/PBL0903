# 🚗 Car Microservice - Next.js

A modern car data management system with microservice architecture built using **Next.js 14**, **SQLite**, and **Tailwind CSS**.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Next.js Application                        │
│                    (App Router)                              │
└──────────────┬────────────────┬────────────────┬────────────┘
               │                │                │
       ┌───────▼───────┐ ┌──────▼──────┐ ┌───────▼───────┐
       │  /api/ms1     │ │  /api/ms2   │ │   /api/ms3    │
       │  Microservice │ │ Microservice│ │  Microservice │
       └───────┬───────┘ └──────┬──────┘ └───────┬───────┘
               │                │                │
               └───────┬────────┘                │
                       ▼                         ▼
                   DB-A.db                   DB-B.db
                  (SQLite)                  (SQLite)
```

### Database Mapping

| Microservice | Database | API Endpoint |
|--------------|----------|--------------|
| **MS1** | DB-A | `/api/ms1` |
| **MS2** | DB-A | `/api/ms2` |
| **MS3** | DB-B | `/api/ms3` |

## ✨ Features

- **CRUD Operations**: Create, Read, Update, Delete car data
- **Search**: Real-time search across all car fields
- **Multi-Database**: Two separate SQLite databases
- **Modern UI**: Cyberpunk-inspired design with animations
- **Responsive**: Works on desktop and mobile
- **Type-Safe**: Built with TypeScript

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone/Download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Initialize databases with sample data**
   ```bash
   npm run init-db
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
car-microservice-nextjs/
├── databases/
│   ├── DB-A.db          # Database for MS1 & MS2
│   └── DB-B.db          # Database for MS3
├── scripts/
│   └── init-db.js       # Database initialization
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ms1/route.ts    # MS1 API endpoints
│   │   │   ├── ms2/route.ts    # MS2 API endpoints
│   │   │   └── ms3/route.ts    # MS3 API endpoints
│   │   ├── ms1/page.tsx        # MS1 Dashboard
│   │   ├── ms2/page.tsx        # MS2 Dashboard
│   │   ├── ms3/page.tsx        # MS3 Dashboard
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Home page
│   │   └── globals.css
│   ├── components/
│   │   ├── CarTable.tsx        # Data table component
│   │   ├── CarForm.tsx         # Create/Edit form
│   │   ├── CarDetail.tsx       # View detail modal
│   │   ├── DeleteConfirm.tsx   # Delete confirmation
│   │   └── Toast.tsx           # Notification toast
│   └── lib/
│       └── database.ts         # Database utilities
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🔌 API Endpoints

All microservices support the same endpoints:

### GET `/api/ms[1-3]`
Get all cars or search
- Query params: `?search=query` or `?id=1`

### POST `/api/ms[1-3]`
Create a new car
```json
{
  "carname": "Civic",
  "carbrand": "Honda",
  "carmodel": "2024",
  "carprice": "25000",
  "description": "Reliable sedan"
}
```

### PUT `/api/ms[1-3]`
Update an existing car
```json
{
  "id": 1,
  "carname": "Civic Type R",
  "carbrand": "Honda",
  "carmodel": "2024",
  "carprice": "45000",
  "description": "Performance variant"
}
```

### DELETE `/api/ms[1-3]?id=1`
Delete a car by ID

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript

## 📝 Data Model

```typescript
interface Car {
  id: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
  description: string;
}
```

## 🎨 UI Features

- Cyberpunk/Futuristic theme
- Gradient animations
- Responsive design
- Modal dialogs for forms
- Toast notifications
- Loading states
- Search functionality

## 📄 License

MIT License
