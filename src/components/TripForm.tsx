import { useState, type SubmitEvent } from "react";
import type { Trip } from "../_mocks_/trips";

export function TripForm() {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateForm();
    if (errors !== true) {
      alert(`Form has errors: ${formErrors.name}`);
      return;
    }
    alert("Form submitted!");
  };

  const [formModel, setFormModel] = useState<Omit<Trip, "id">>({
    name: "",
    date: "",
    description: "",
    length: 0,
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof Trip, string>>>({});

  const validateForm = () => {
    if (!formModel.name) {
      const newErrors = { ...formErrors, name: "Trip name is required!" };
      setFormErrors(newErrors);
      return newErrors;
    }
    return true;
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="tripName">Trip Name</label>
      <input
        id="tripName"
        type="text"
        name="name"
        value={formModel.name}
        onChange={(e) => {
          setFormModel({ ...formModel, name: e.target.value });
        }}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
