import React from "react";
import {Formik, Form, Field, ErrorMessage} from "formik";
import * as Yup from 'yup';

export const YouTubeForm = () => {

  const validationSchema = Yup.object({
    name:    Yup.string().required("Required"),
    email:   Yup.string().email("Invalid Email Format").required("Required"),
    channel: Yup.string().required("Required")
  });

  const initialValues = {
    name: '',
    email: '',
    channel: '',
    comments: '',
    address: ''
  };

  const onSubmit = (values) => {
    console.log('Form Data', values)
  }

  return (
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
    <div className="container">
      <div className="form-container">
        <h2>YouTube Form</h2>
        <Form>
          <div className="form-group">

            <label htmlFor="name">Name</label>
            <Field type="text" id="name" name="name" placeholder="Enter name"/>
            <ErrorMessage name={'name'}/>

            <label htmlFor="email">Email</label>
            <Field type="email" id="email" name="email" placeholder="Enter email"/>
            <ErrorMessage name={'email'}/>

            <label htmlFor="channel">Channel</label>
            <Field type="text" id="channel" name="channel" placeholder="Enter channel"/>
            <ErrorMessage name={'channel'}/>

            <label htmlFor="comments">Comments</label>
            <Field as="textarea" id="comments" name="comments" placeholder="Enter comments"/>
            <ErrorMessage name={'comments'}/>

            <label htmlFor="address">Address</label>
            <Field name="address">
              {
                (props) => {
                  const {field, form, meta} = props;
                  console.log('Render props', props);
                  return (
                    <div>
                      <input type="text" id = 'address' {...field}/>
                      {meta.touched && meta.error ? <div>{meta.error}</div> : null}
                    </div>
                  )
                }
              }
            </Field>
            <ErrorMessage name={'address'}/>

          </div>
          <button type="submit">Submit</button>
        </Form>

      </div>
    </div>
    </Formik>
  );
};
