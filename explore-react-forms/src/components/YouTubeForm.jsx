import React from "react";
import {Formik, Form, Field, ErrorMessage, FieldArray} from "formik";
import * as Yup from 'yup';
import {TextError} from "./TextError.jsx";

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
    address: '',
    social: {
      facebook: '',
      twitter: ''
    },
    phoneNumbers: ['', ''],
    phNumbers: ['']
  };

  const onSubmit = (values) => {
    console.log('Form Data', values)
  }

  return (
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
    <div className="container">
      <div className="form-container">
        <h4><center>YouTube Form</center></h4>
        <Form>
          <div className="form-group">

            <label htmlFor="name">Name</label>
            <Field type="text" id="name" name="name" placeholder="Enter name"/>
            <ErrorMessage name='name' component={TextError}/>

            <label htmlFor="email">Email</label>
            <Field type="email" id="email" name="email" placeholder="Enter email"/>
            {/*Render Props Pattern*/}
            <ErrorMessage name={'email'}>
              {
                (errorMessage) => <div className='error'> {errorMessage} </div>
              }
            </ErrorMessage>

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

            <label htmlFor="facebook">Facebook Profile</label>
            <Field type="text" id="facebook" name="social.facebook" placeholder="Enter facebook url"/>
            <ErrorMessage name={'facebook'}/>

            <label htmlFor="twitter">Twitter Profile</label>
            <Field type="text" id="twitter" name="social.twitter" placeholder="Enter twitter url"/>
            <ErrorMessage name={'twitter'}/>

            <label htmlFor="primaryPh">Primary Phone Number</label>
            <Field type="text" id="primaryPh" name="phoneNumbers[0]" placeholder="Enter Primary Phone"/>
            <ErrorMessage name={'primaryPh'}/>

            <label htmlFor="secondaryPh">Secondary Phone Number</label>
            <Field type="text" id="secondaryPh" name="phoneNumbers[1]" placeholder="Enter Secondary Phone"/>
            <ErrorMessage name={'secondaryPh'}/>

            <label htmlFor="phNumbers">List of Phone Numbers</label>
            <FieldArray name="phNumbers">
              {
                (fieldArrayRenderProps) => {
                  console.log('fieldArrayRenderProps', fieldArrayRenderProps);
                  const {push, remove, form} = fieldArrayRenderProps;
                  const {values} = form;
                  const {phNumbers} = values;
                  return <div> {
                      phNumbers.map((phNumber, index) => (
                        <div key={index}>
                          <Field name = {`phNumbers[${index}]`}/>
                          {index > 0 && <button type='button' onClick={() => remove(index)}>-</button>}
                          <button type='button' onClick={() => push('')}>+</button>
                        </div>
                      ))
                    }
                  </div>
                }
              }
            </FieldArray>
            <ErrorMessage name={'phNumbers'}/>

          </div>
          <button type="submit">Submit</button>
        </Form>

      </div>
    </div>
    </Formik>
  );
};
