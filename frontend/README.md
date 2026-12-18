# MediCare appointments

Next.js frontend for the doctor appointment app. It uses the Express API in the sibling `backend` folder.

## Run locally

1. Configure `backend/.env` with `MONGO_URL`, `JWT_SECRET_KEY`, and the mail settings used by email verification (`EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, and `EMAIL_FROM`).
2. Start the backend from `backend/` with `npm start`.
3. Optionally seed the five sample doctors with `npm run seed:doctors` from `backend/`.
4. Start this frontend with `npm run dev` and open `http://localhost:3000`.

The frontend defaults to `http://localhost:4000/api`. Set `NEXT_PUBLIC_API_URL` if the backend uses a different URL. Authenticated requests use the backend's HTTP-only `token` cookie; no refresh-token flow is used.

## Main routes

- `/register`, `/verify-email`, `/login` — account access
- `/doctors` and `/book-appointment/[id]` — search doctors and book an open slot
- `/user/my-appointment` — view and cancel patient bookings
- `/admin/doctor-management` and `/admin/all-appointment` — manage doctors and review bookings

The admin pages require an account whose backend role is `admin`. New registrations receive the `user` role by default.
