
import React, { useState } from 'react';
function App() {
  const [data, setData] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    setData({ username, password });
  }
  const isLoggedIn =
    data &&
    data.username === "user" &&
    data.password === "password";
  return (
    <div>
      <h1>Login Page</h1>
      {data && (
        data.username === "user" && data.password === "password"
          ? <h3>Welcome, user!</h3>
          : <h3>Invalid username or password</h3>
      )}

      {!isLoggedIn && (
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username : </label>
          <input id="username" type="text" name="username" required /><br />

          <label htmlFor="password">Password : </label>
          <input id="password" type="password" name="password" required /><br />

          <button type="submit">submit</button>
        </form>
      )}
    </div>
  );
}

export default App;
