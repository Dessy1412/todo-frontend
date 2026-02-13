# Todo Project

## Cara Menjalankan Project

- Backend:
  cd todo-api
  npm run start:dev
- Frontend:
  cd todo-frontend
  npm start

## Versi Node

- Node.js v18.x

## Keputusan Teknis Project

1. Frontend menggunakan tools React dengan fetch API untuk komunikasi ke backend.
2. Backend menggunakan NestJS + PostgreSQL dengan TypeORM.
3. Port: Backend di 3000, Frontend otomatis pindah ke 3001 jika bentrok.
