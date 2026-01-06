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

    // Helper function to set border
    const setBorder = (ref, condition) => {
      ref.current.style.border = condition ? "" : "1px solid red";
    };

    setBorder(name, nameValue !== "");
    setBorder(email, emailValue !== "");
    setBorder(message, messageValue !== "");
    setBorder(acceptAllCondition, acceptValue);

    if (!nameValue || !emailValue || !messageValue || !acceptValue) {
      isValid = false;
    }

    return isValid;
  };

  const submitForm = (e) => {
    e.preventDefault();
    const phoneNumber = "212626636802"; // ton numéro
    const messageText = `Name: ${name.current.value}%0AEmail: ${email.current.value}%0AMessage: ${message.current.value}`;
    window.open(`https://wa.me/${phoneNumber}?text=${messageText}`, "_blank");

    if (validateForm()) {
      setIsFormSent(true);
      resetForm();
      // Hide alert after 3 seconds
      setTimeout(() => setIsFormSent(false), 3000);
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="w-100" style={{ maxWidth: "500px" }}>
        {/*---Alert---*/}
        {isFormSent && (
          <div className="alert alert-success" role="alert">
            <strong>Success!</strong> Message sent successfully.
          </div>
        )}

        <form onSubmit={submitForm}>
          <h1>Contact Form</h1>
          <hr />
          {/* Name input  */}
          <div className="form-outline mb-4">
            <label className="form-label" htmlFor="name">
              Name
            </label>
            <input type="text" id="name" className="form-control" ref={name} />
          </div>

          {/* Email input */}
          <div className="form-outline mb-4">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input type="email" id="email" className="form-control" ref={email} />
          </div>

          {/* Message input */}
          <div className="form-outline mb-4">
            <label className="form-label" htmlFor="message">
              Message
            </label>
            <textarea
              className="form-control"
              id="message"
              rows="4"
              ref={message}
            ></textarea>
          </div>

          {/* Checkbox */}
          <div className="form-check d-flex mb-4 align-items-center">
            <input
              className="form-check-input me-2"
              type="checkbox"
              id="acceptAllConditions"
              ref={acceptAllCondition}
            />
            <label className="form-check-label" htmlFor="acceptAllConditions">
              Accept all conditions
            </label>
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-100 mb-4">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
