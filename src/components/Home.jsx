import React, { useState } from "react";
import "./Home.css";

const initialValues = { fname: "", lname: "", email: "", phone: "" };

const validate = (values) => {
  const errors = {};

  if (!values.fname.trim()) errors.fname = "First name is required";
  if (!values.lname.trim()) errors.lname = "Last name is required";

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^\+?[0-9\s-]{10,15}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number";
  }

  return errors;
};

function Field({ label, name, type, placeholder, autoComplete, values, errors, touched, onChange, onBlur }) {
  const showError = touched[name] && errors[name];
  const errorId = `${name}-error`;

  return (
    <div className={`field${showError ? " has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={showError ? "true" : "false"}
        aria-describedby={showError ? errorId : undefined}
      />
      {showError && (
        <p className="field-error" id={errorId} role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ fname: true, lname: true, email: true, phone: true });

    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setTouched({});
    setSubmitted(false);
  };

  const fullName = `${values.fname} ${values.lname}`.trim();
  const fieldProps = { values, errors, touched, onChange: handleChange, onBlur: handleBlur };

  return (
    <main className="form-page">
      <div className="form-card">
        {submitted ? (
          <div className="success">
            <div className="success-icon" aria-hidden="true">&#10003;</div>
            <h2>Thanks, {values.fname.trim()}!</h2>
            <p>Your details were submitted. We will reach you at {values.email.trim()}.</p>
            <button type="button" className="submit-btn" onClick={handleReset}>
              Submit another response
            </button>
          </div>
        ) : (
          <>
            <header className="form-header">
              <h1>{fullName ? `Hello, ${fullName}` : "Hello there"}</h1>
              <p>Fill in your details and we will get back to you.</p>
            </header>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <Field {...fieldProps} label="First name" name="fname" type="text" placeholder="Ameer" autoComplete="given-name" />
                <Field {...fieldProps} label="Last name" name="lname" type="text" placeholder="Hamza" autoComplete="family-name" />
              </div>
              <Field {...fieldProps} label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              <Field {...fieldProps} label="Phone" name="phone" type="tel" placeholder="+92 300 1234567" autoComplete="tel" />

              <button type="submit" className="submit-btn">Submit</button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
