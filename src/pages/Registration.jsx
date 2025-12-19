import { useState } from "react";
// import { useContext } from "react";
// import { RegistrationContext } from "../context/RegistrationContext";
import { useStepper } from "../hooks/useStepper";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Table from "../components/Table";
import { usePagination } from "../hooks/usePagination";
import { useRecoilState } from "recoil";
import { registrationAtom, usersAtom } from "../recoil/registrationAtom";

const personalSchema = Yup.object({
  name: Yup.string().required("Name required"),
  email: Yup.string().email().required("Email required"),
});

const addressSchema = Yup.object({
  city: Yup.string().required("City required"),
  country: Yup.string().required("Country required"),
});

const documentSchema = Yup.object({
  image: Yup.mixed().required("Image required"),
});

export default function Registration() {
  // const { users, setUsers, formData, setFormData } =
  //   useContext(RegistrationContext);

  const [users, setUsers] = useRecoilState(usersAtom);
  const [formData, setFormData] = useRecoilState(registrationAtom);

  const [editUser, setEditUser] = useState(null);

  const { step, next, back, reset } = useStepper(4);
  const [preview, setPreview] = useState(null);


  const submitFinal = () => {
    if(!formData.personal.name || !formData.personal.email || !formData.address.city || !formData.address.country || !preview) 
    {
      alert("Please complete all steps before submitting.");
      return;
    }
    
    const userData = {
      id: editUser ? editUser.id : Date.now(),
      ...formData.personal,
      ...formData.address,
      image: preview,
    };

    if(editUser) {
      setUsers((prev) => 
        prev.map((u) => (u.id === editUser.id ? userData : u))
      );
    }
    else {
      setUsers((prev) => [...prev, userData]);
    }

    setEditUser(null);
    setFormData({ personal: {}, address: {}, document: {} });    
    setPreview(null);
    reset();
  };

  const handleEdit = (user) => {
    setEditUser(user);

    setFormData({
      personal: {
        name: user.name,
        email: user.email,
      },
      address: {
        city: user.city,
        country: user.country,
      },
      document: {},
    });

    setPreview(user.image);
    reset();
  };

  const { currentData } = usePagination(users, 5);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">Multi-Step Registration</h2>

      {/* STEP 1 */}
      {step === 0 && (
        <Formik
          initialValues={formData.personal}
          enableReinitialize
          validationSchema={personalSchema}
          onSubmit={(values) => {
            setFormData({ ...formData, personal: values });
            next();
          }}
        >
          <Form className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded">
            <div>
              <Field name="name" placeholder="Name" className="input" />
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1"/>
            </div>
            <div>
              <Field name="email" placeholder="Email" className="input" />
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <button type="submit" className="btn">Next</button>
          </Form>
        </Formik>
      )}

      {/* STEP 2 */}
      {step === 1 && (
        <Formik
          initialValues={formData.address}
          enableReinitialize
          validationSchema={addressSchema}
          onSubmit={(values) => {
            setFormData({ ...formData, address: values });
            next();
          }}
        >
          <Form className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded">
            <div>
              <Field name="city" placeholder="City" className="input" />
              <ErrorMessage name="city" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div>
              <Field name="country" placeholder="Country" className="input" />
              <ErrorMessage name="country" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div className="flex justify-between">
              <button type="button" onClick={back} className="btn-gray">
                Back  
              </button>
              <button type="submit" className="btn">Next</button>
            </div>
          </Form>
        </Formik>
      )}

      {/* STEP 3 */}
      {step === 2 && (
        <Formik
          initialValues={{ image: null }}
          validationSchema={documentSchema}
          onSubmit={() => next()}
        >
          {({ setFieldValue, errors, touched }) => (
            <Form className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  setFieldValue("image", file);
                  setPreview(URL.createObjectURL(file));
                }}
              />
              {
                errors.image && touched.image && (
                  <div className="text-red-500 text-sm">
                    {errors.image}
                  </div>
                )
              }
              {preview && (
                <img
                  alt="user-image"
                  src={preview}
                  className="w-24 h-24 rounded object-cover"
                />
              )}
              <div className="flex justify-between">
                <button type="button" onClick={back} className="btn-gray">
                  Back
                </button>
                <button type="submit" className="btn">Next</button>
              </div>
            </Form>
          )}
        </Formik>
      )}

      {/* STEP 4 – REVIEW */}
      {step === 3 && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded space-y-4">
          <h3 className="text-xl font-semibold">Review Details</h3>

          <p><b>Name:</b> {formData.personal.name}</p>
          <p><b>Email:</b> {formData.personal.email}</p>
          <p><b>City:</b> {formData.address.city}</p>
          <p><b>Country:</b> {formData.address.country}</p>

          {preview && (
            <img src={preview} alt="review-image" className="w-24 h-24 rounded" />
          )}

          <div className="flex justify-between">
            <button onClick={back} className="btn-gray">Back</button>
            <button onClick={submitFinal} className="btn">
              {editUser ? "Update" : "Submit"}
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <Table
        data={currentData}
        onEdit={handleEdit}
        onDelete={(id) =>
          setUsers(users.filter((u) => u.id !== id))
        }
        
      />
    </div>
  );
}
