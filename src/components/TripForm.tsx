import { type JSX, type PropsWithChildren, type SubmitEvent } from "react";
import { useTrips } from "../store/useTrips";
import { Link } from "@tanstack/react-router";
// import type { Trip } from "../_mocks_/trips";

type TripFormProps = { formFields: JSX.Element };

export function TripForm({ formFields }: TripFormProps) {
  const addTrip = useTrips((state) => state.addTrip);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    //   const errors = validateForm();
    //   if (errors !== true) {
    //     alert(`Form has errors: ${formErrors.name}`);
    //     return;
    //   }
    addTrip({
      id: 5,
      name: "abc",
      date: "2027-01-01",
      description: "new trip",
      length: 10,
    });
    alert("Form submitted!");
  };

  //   const [formModel, setFormModel] = useState<Omit<Trip, "id">>({
  //     name: "",
  //     date: "",
  //     description: "",
  //     length: 0,
  //   });
  //   const [formErrors, setFormErrors] = useState<Partial<Record<keyof Trip, string>>>({});

  //   const validateForm = () => {
  //     if (!formModel.name) {
  //       const newErrors = { ...formErrors, name: "Trip name is required!" };
  //       setFormErrors(newErrors);
  //       return newErrors;
  //     }
  //     return true;
  //   };

  return (
    <form onSubmit={handleSubmit}>
      {formFields}
      <button type="submit">Submit</button>
      <Link to="/trip-overview">Back to List</Link>
    </form>
  );
}
