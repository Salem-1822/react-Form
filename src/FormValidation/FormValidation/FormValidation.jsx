import { useRef, useState } from "react";

export default function FormValidation() {
  const name = useRef();
  const email = useRef();
  const message = useRef();
  const acceptAllCondition = useRef();

  const [isFormSent, setIsFormSent] = useState(false);

  const resetForm = () => {
    name.current.value = "";
    email.current.value = "";
    message.current.value = "";
    acceptAllCondition.current.checked = false;
  };

  const validateForm = () => {
    let isValid = true;

    const nameValue = name.current.value.trim();
    const emailValue = email.current.value.trim();
    const messageValue = message.current.value.trim();
    const acceptValue = acceptAllCondition.current.checked;

    // regex ديال الإيميل
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // function باش نلوّنو border
    const setBorder = (ref, condition) => {
      ref.current.style.border = condition ? "" : "1px solid red";
    };

    setBorder(name, nameValue !== "");
    setBorder(email, emailRegex.test(emailValue));
    setBorder(message, messageValue !== "");

    // checkbox (bootstrap ما كيبانش فيه border مزيان ولكن نخليه)
    acceptAllCondition.current.style.outline = acceptValue
      ? ""
      : "2px solid red";

    if (
      !nameValue ||
      !emailRegex.test(emailValue) ||
      !messageValue ||
      !acceptValue
    ) {
      isValid = false;
    }

    return isValid;
  };

  const submitForm = (e) => {
    e.preventDefault();

    // verification
    if (!validateForm()) return;

    const phoneNumber = "212626636802";

    const messageText = encodeURIComponent(
      `Name: ${name.current.value}
Email: ${email.current.value}
Message: ${message.current.value}`
    );

    window.open(
      `https://wa.me/${phoneNumber}?text=${messageText}`,
      "_blank"
    );

    setIsFormSent(true);
    resetForm();

    setTimeout(() => setIsFormSent(false), 3000);
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="w-100" style={{ maxWidth: "500px" }}>
        {isFormSent && (
          <div className="alert alert-success">
            <strong>Success!</strong> Message sent successfully.
          </div>
        )}

        <form onSubmit={submitForm}>
          <h1>Contact Form</h1>
          <hr />

          <div className="mb-4">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" ref={name} />
          </div>

          <div className="mb-4">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" ref={email} />
          </div>

          <div className="mb-4">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" ref={message}></textarea>
          </div>

          <div className="form-check d-flex align-items-center mb-4">
            <input
              type="checkbox"
              className="form-check-input me-2"
              ref={acceptAllCondition}
            />
            <label className="form-check-label">
              Accept all conditions
            </label>
          </div>

          <button className="btn btn-primary w-100">Submit</button>
        </form>
      </div>
    </div>
  );
}
