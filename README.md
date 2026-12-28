# Full Stack Open

My solutions to the [Full Stack Open](https://fullstackopen.com/en/) course exercises.

## Phonebook (part 3)

- Live app: https://fullstackopen-production-d4666dac.up.railway.app
- Backend: [part3/phonebook](part3/phonebook)
- Frontend: [part2/phonebook](part2/phonebook)

### Running locally

Create `part3/phonebook/.env`:

```
MONGODB_URI=<your MongoDB connection string>
PORT=3001
```

Start the backend:

```
cd part3/phonebook
npm install
npm run dev
```

Start the frontend in another terminal:

```
cd part2/phonebook
npm install
npm run dev
```
