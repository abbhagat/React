import React from "react";
import {useFormik} from "formik";
import * as Yup from 'yup';

export const YouTubeForm = () => {

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validationSchema = Yup.object({
    name:    Yup.string().required("Required"),
    email:   Yup.string().email("Invalid Email Format").required("Required"),
    channel: Yup.string().required("Required")
  });

  const initialValues = {
    name: '',
    email: '',
    channel: ''
  };

  const onSubmit = (values) => {
    console.log('Form Data', values)
  }

  const validate = values => {
    let errors = {}
    if (!values.name) {
      errors.name = 'Required'
    }
    if (!values.email) {
      errors.email = 'Required'
    } else if (!emailRegex.test(values.email.trim())) {
      errors.email = 'Invalid Email Format'
    }
    if (!values.channel) {
      errors.channel = 'Required'
    }
    return errors;
  }

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema
    // validate
  });

  // console.log('Form Values', formik.errors);
  console.log('Visited Fields', formik.touched);

  return (
    <div className="container">
      <div className="form-container">
        <h2>YouTube Form</h2>
        <form onSubmit={formik.handleSubmit}>
          <div className="form-group">

            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter name"
                   onChange={formik.handleChange}
                   onBlur={formik.handleBlur}
                   value={formik.values.name}>
            </input>
            {formik.touched.name && formik.errors.name ? <div className={'error'}>{formik.errors.name}</div> : null}

            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter email"
                   onChange={formik.handleChange}
                   onBlur={formik.handleBlur}
                   value={formik.values.email}>
            </input>
            {formik.touched.email && formik.errors.email ? <div className={'error'}>{formik.errors.email}</div> : null}

            <label htmlFor="channel">Channel</label>
            <input type="text" id="channel" name="channel" placeholder="Enter channel"
                   onChange={formik.handleChange}
                   onBlur={formik.handleBlur}
                   value={formik.values.channel}>
            </input>
            {formik.touched.channel && formik.errors.channel ? <div className={'error'}>{formik.errors.channel}</div> : null}

          </div>
          <button type="submit">Submit</button>
        </form>

      </div>
    </div>
  );
};
