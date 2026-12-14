import { useState } from "react";

export const ExampleControlled = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(""); 
  const [usernameError, setUsernameError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formdata, setFormdata] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.length === 0) {
      setUsernameError("enter username");
    }
    if (age.length === 0) {
      setAgeError("enter age");
    }
    if (email.length === 0) {
      setEmailError("enter email");
    }

    if (age.length > 0 && email.length > 0 && username.length > 0) {
      setEmailError("");
      setUsernameError("");
      setAgeError("");

      setFormdata({
        username: username,
        age: age,
        email: email,
      });
    }
  };

  function handleAge(e) {
    const value = e.target.value;

    if (value === "") {
      setAge("");
      setAgeError("");
      return;
    }

    const agetonum = parseInt(value, 10);
    if (agetonum >= 0 && agetonum <= 100) {
      setAge(value);
      setAgeError("");
    } else {
      setAgeError("enter age between 0 to 100");
    }
  }

  const handleUsername = (e) => {
    const value = e.target.value;

    for (let char of value) {
      const code = char.charCodeAt(0);
      const isUpper = code >= 65 && code <= 90;
      const isLower = code >= 97 && code <= 122;

      if (!isUpper && !isLower) {
        setUsernameError("username only contains a-z or A-Z characters only");
        return;
      }
    }

    setUsername(value);
    setUsernameError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Registration form</legend>

        <p>Username</p>
        <input type="text" onChange={handleUsername} value={username} />
        <p>{usernameError}</p>

        <p>email</p>
        {/* 4. Added value={email} to make it controlled */}
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <p>{emailError}</p>

        <p>age</p>
        <input type="number" onChange={handleAge} value={age} />
        <p>{ageError}</p>

        <button type="submit">submit</button>
      </fieldset>

      <div>
        <p>username: {formdata.username}</p>
        <p>age: {formdata.age}</p>
        <p>email: {formdata.email}</p>
      </div>
    </form>
  );
};
