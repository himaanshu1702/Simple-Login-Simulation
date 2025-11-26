const express = require('express');
const app = express();

app.use(express.json());

const user = {
  username: "admin",
  password: "1234"
};

// Add this welcome route
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to Login API!",
    endpoint: "POST /login",
    example: {
      username: "admin",
      password: "1234"
    }
  });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === user.username && password === user.password) {
    res.json({
      success: true,
      message: "Login successful!"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid credentials"
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Login API running on http://localhost:${PORT}`);
});